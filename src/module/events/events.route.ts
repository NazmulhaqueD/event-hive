import { Router } from "express";
import auth from "../../middleware/auth";
import { eventsController } from "./events.controller";

const router = Router();
router.post("/", auth("organizer"), eventsController.createEvent);
export const eventsRouter = router;
