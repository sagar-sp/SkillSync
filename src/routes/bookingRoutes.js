import express from "express";
import { validate } from "../middlewares/validate.js";
import { createBookingSchema } from "../validators/bookingValidator.js";
import {
  createBooking,
  getBookingById,
  getMyBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/me", getMyBookings);
router.get("/:id", getBookingById);
router.post("/", validate(createBookingSchema), createBooking);

export default router;