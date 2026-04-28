import { Router } from "express";
import { createDocument, listDocuments, updateDocumentStatus } from "../controllers/document.controller.js";
import { authenticate, authorize } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.use(authenticate);
router.get("/", listDocuments);
router.post("/", upload.array("files", 10), createDocument);
router.patch("/:id/status", authorize("admin", "accountant"), updateDocumentStatus);

export default router;
