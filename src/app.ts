import express, { type Application } from "express";
import sendResponse from "./utils/sendResponse";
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

export default app;
