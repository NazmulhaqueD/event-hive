import express, { type Application } from "express";
import globalErrorHandler from "./middleware/globalErrorHandler";
import { authRoute } from "./module/auth/auth.route";
import { eventsRouter } from "./module/events/events.route";
import sendResponse from "./utils/sendResponse";
import { bookingRouter } from "./module/bookings/bookings.route";
const app: Application = express();

// * Builtin middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "This is root route",
  });
});
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventsRouter);
app.use("/api/v1/bookings", bookingRouter);
app.use(globalErrorHandler);

export default app;
