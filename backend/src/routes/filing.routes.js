import { Router } from "express";
import { createFiling, listFilings, updateWorkflow, uploadAcknowledgement } from "../controllers/filing.controller.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.use(authenticate);
router.get("/", listFilings);
router.post("/", authorize("admin", "accountant"), createFiling);
router.patch("/:id/workflow", authorize("admin", "accountant"), updateWorkflow);
router.patch("/:id/acknowledgement", authorize("admin", "accountant"), upload.single("file"), uploadAcknowledgement);

export default router;
