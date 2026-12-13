import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventsService } from "./events.service";

const createEvent = async (req: Request, res: Response) => {
  try {
    const { title, description, category, date, location, total_seats, price } =
      req.body;
    if (
      !title ||
      !description ||
      !category ||
      !location ||
      !date ||
      total_seats == null ||
      total_seats <= 0 ||
      price == null ||
      price < 0
    ) {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "All fields are required",
      });
    }
    const result = await eventsService.createEventsIntoDB(
      req.body,
      req.user.id,
    );

    return sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Event created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const getEvents = async (req: Request, res: Response) => {
  try {
    const result = await eventsService.getEventsFromDB(
      req.query.search as string,
    );

    return sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error.message,
      error: error,
    });
  }
};

const getSingleEvent = async (req: Request, res: Response) => {
  try {
    const result = await eventsService.getSingleEventFromDB(
      req.params.id as string,
    );
    return sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error.message,
      error: error,
    });
  }
};
export const eventsController = {
  createEvent,
  getEvents,
  getSingleEvent,
};
