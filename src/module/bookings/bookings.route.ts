import { Router } from "express";
import auth from "../../middleware/auth";
import { bookingController } from "./bookings.controller";

const router = Router();
router.post(
  "/",
  auth("attendee", "organizer"),
  bookingController.createBooking,

  router.get("/", auth(), bookingController.getAllOwnBookings),
);

export const bookingRouter = router;
