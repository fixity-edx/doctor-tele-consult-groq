# Online Doctor Appointment & Teleconsultation System ✅
Groq AI + JWT Auth + RBAC + Healthcare Dashboard UI

✅ React (Vite) + TailwindCSS (Healthcare UI + appointment scheduler modal)  
✅ Node.js + Express + MongoDB Atlas  
✅ AI: Groq provides symptom guidance + safe basic advice (non-diagnostic)  
✅ AI triggers: whenever patient requests appointment  
✅ RBAC Roles:
- Patient (`user`) → request/view appointments
- Doctor (`doctor`) / Admin (`admin`) → approve/cancel appointments, view all
✅ Security: JWT, bcrypt, validation, sanitization, Helmet, rate-limit, optional CSRF
✅ Deployable: Vercel + Render

---

## Folder Structure
```
doctor-teleconsult-groq-rbac/
  frontend/
  backend/
  README.md
```

---

# 1) Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm start
```

Backend: `http://localhost:5000`

Fill `.env`:
- `MONGODB_URI`
- `JWT_SECRET`
- `GROQ_API_KEY`

---

# 2) Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`

---

# Create Doctor/Admin Account
All signups create `role=user` (patient).

To make doctor/admin:
MongoDB Atlas → `users` collection → edit field:
```json
"role": "doctor"
```
or
```json
"role": "admin"
```

Login again.

---

# Deployment (Free Tier)

## Backend → Render
- Root: `backend`
- Build: `npm install`
- Start: `npm start`

## Frontend → Vercel
- Root: `frontend`
- Env var:
```
VITE_API_BASE_URL=https://<render-backend-url>
```

---

# Teleconsultation
This mini project includes UI placeholder for future video calling integration (WebRTC / Jitsi).

---

## Disclaimer
AI guidance is informational only and not a medical diagnosis.
Always consult a doctor for medical decisions.
