import Appointment from "../models/Appointment.js";
import { symptomGuidance } from "../services/groqService.js";

export async function listAppointments(req, res, next){
  try{
    const isDoctor = ["doctor","admin"].includes(req.user.role);
    const filter = isDoctor ? {} : { patient: req.user._id };
    const items = await Appointment.find(filter)
      .sort({ createdAt: -1 })
      .populate("patient","name email role");
    res.json(items);
  }catch(err){ next(err); }
}

export async function createAppointment(req, res, next){
  try{
    const { department, date, slot, symptoms } = req.body;

    const aiAdvice = await symptomGuidance({ symptoms, department });

    const ap = await Appointment.create({
      patient: req.user._id,
      department, date, slot, symptoms,
      aiAdvice,
      status: "pending",
    });

    const populated = await Appointment.findById(ap._id).populate("patient","name email");
    res.status(201).json(populated);
  }catch(err){ next(err); }
}

export async function approveAppointment(req, res, next){
  try{
    const ap = await Appointment.findById(req.params.id);
    if(!ap){ res.status(404); throw new Error("Appointment not found"); }
    ap.status = "approved";
    await ap.save();
    res.json({ message: "Approved" });
  }catch(err){ next(err); }
}

export async function cancelAppointment(req, res, next){
  try{
    const ap = await Appointment.findById(req.params.id);
    if(!ap){ res.status(404); throw new Error("Appointment not found"); }
    ap.status = "cancelled";
    await ap.save();
    res.json({ message: "Cancelled" });
  }catch(err){ next(err); }
}
