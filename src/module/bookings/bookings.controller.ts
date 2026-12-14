import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { bookingService } from "./bookings.service";

const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await bookingService.createBookingIntoDB(
      req.body,
      req.user.id,
    );
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Tickets booked successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    next(error);
  }
};

//* Get all bookings
const getAllOwnBookings = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await bookingService.getAllOwnBookingsFromDB(req.user.id);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const bookingController = { createBooking, getAllOwnBookings };
