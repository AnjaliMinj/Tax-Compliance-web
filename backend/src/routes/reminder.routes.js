import { Router } from "express";
import { generateReminders, listReminders, updateReminder } from "../controllers/reminder.controller.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);
router.get("/", listReminders);
router.post("/generate", authorize("admin"), generateReminders);
router.patch("/:id", authorize("admin", "accountant"), updateReminder);

export default router;
