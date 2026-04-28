import { Router } from "express";
import { createInvoice, listInvoices, payInvoice } from "../controllers/invoice.controller.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);
router.get("/", listInvoices);
router.post("/", authorize("admin"), createInvoice);
router.post("/:id/pay", payInvoice);

export default router;
