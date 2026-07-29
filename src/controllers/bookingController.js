import Booking from "../models/Bookings.js";
import Skills from "../models/Skills.js";
import User from "../models/User.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const createBooking = asyncHandler(async (req, res) => {
    const { skill: skillId, scheduledFor, student: studentIdFromBody } = req.body;

    const skill = await Skills.findById(skillId);
    if (!skill) {
        return res.status(404).json({ success: false, error: "Skill not found" });
    }

    const studentId = req.user?._id ?? studentIdFromBody;
    if (!studentId) {
        return res.status(400).json({
            success: false,
            error: "Student id is required",
        });
    }


    const teacher = await User.findOne({ skills: skillId });
    if (!teacher) {
        return res.status(404).json({
            success: false,
            error: "No teacher found for this skill",
        });
    }

    const booking = await Booking.create({
        student: studentId,
        teacher: teacher._id,
        skill: skill._id,
        scheduledFor,
    });

    res.status(201).json({ success: true, data: booking });
});

export const getBookingById = asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id)
        .populate("student", "name email")
        .populate("teacher", "name email")
        .populate("skill", "name level");

    if (!booking) {
        return res.status(404).json({ success: false, error: "Booking not found" });
    }

    res.status(200).json({ success: true, data: booking });
});

export const getMyBookings = asyncHandler(async (req, res) => {
    const bookings = await Booking.find({ student: req.user._id })
        .populate("teacher", "name email")
        .populate("skill", "name level");

    res.status(200).json({ success: true, data: bookings });
});
