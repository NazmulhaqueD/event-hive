import express, { type Application } from "express";
import auth from "./middleware/auth";
import { authRoute } from "./module/auth/auth.route";
import sendResponse from "./utils/sendResponse";
const app: Application = express();

// * Builtin middleware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
app.use(auth());

app.get("/", (req, res) => {
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "This is root route",
  });
});
app.use("/api/v1/auth", authRoute);

export default app;
