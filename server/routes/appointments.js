import express from "express";
import mongoose from "mongoose";
import Appointment from "../models/Appointment.js";
import { createDemoAppointment, listDemoAppointments, updateDemoStatus } from "../services/demoStore.js";
import { draftAppointmentReply } from "../services/geminiService.js";

const router = express.Router();
const statuses = ["NEW", "CONTACTED", "BOOKED"];

function usingMongo() {
  return mongoose.connection.readyState === 1;
}

router.post("/appointment", async (req, res) => {
  try {
    const { name, phone, problem, date } = req.body;

    if (!name || !phone || !problem || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const appointment = usingMongo()
      ? await Appointment.create({ name, phone, problem, date })
      : createDemoAppointment({ name, phone, problem, date });
    const aiReply = await draftAppointmentReply(appointment);

    res.status(201).json({
      message: "Appointment request received",
      appointment,
      aiReply
    });
  } catch (error) {
    res.status(500).json({ message: "Could not create appointment" });
  }
});

router.get("/appointments", async (_req, res) => {
  try {
    const appointments = usingMongo()
      ? await Appointment.find().sort({ createdAt: -1 })
      : listDemoAppointments();
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch appointments" });
  }
});

router.patch("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!statuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const appointment = usingMongo()
      ? await Appointment.findByIdAndUpdate(req.params.id, { status }, { new: true })
      : updateDemoStatus(req.params.id, status);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: "Could not update status" });
  }
});

export default router;
