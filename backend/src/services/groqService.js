/**
 * Groq AI for symptom guidance.
 * IMPORTANT: We keep it safe: not a medical diagnosis.
 */
async function callGroq({ system, prompt, temperature=0.35, max_tokens=320 }){
  const apiKey = process.env.GROQ_API_KEY;
  if(!apiKey) throw new Error("GROQ_API_KEY missing in .env");
  const model = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt }
      ],
      temperature,
      max_tokens
    })
  });

  const data = await response.json();
  if(!response.ok){
    const msg = data?.error?.message || "Groq API error";
    throw new Error(msg);
  }

  return data?.choices?.[0]?.message?.content?.trim() || "";
}

export async function symptomGuidance({ symptoms, department }){
  const system = "You are a safe healthcare assistant. Provide basic guidance, not diagnosis. Always advise consulting doctor for emergency or severe symptoms.";
  const prompt = `Patient symptoms: ${symptoms}
Department chosen: ${department}

Give:
1) Possible causes (non-diagnostic)
2) What to do now (safe home care)
3) Red flags (when to seek emergency)
4) Questions doctor may ask
Keep it short and clear.`;

  return callGroq({ system, prompt, temperature: 0.35, max_tokens: 340 });
}
