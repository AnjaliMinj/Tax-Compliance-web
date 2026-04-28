import { Router } from "express";
import { createMessage, listMessages, listThreads } from "../controllers/chat.controller.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);
router.get("/threads", listThreads);
router.get("/threads/:threadId/messages", listMessages);
router.post("/threads/:threadId/messages", createMessage);

export default router;
