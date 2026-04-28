import { Router } from "express";
import { assignAccountant, getClient, listClients, updateKyc } from "../controllers/client.controller.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.use(authenticate);
router.get("/", authorize("admin", "accountant"), listClients);
router.get("/:id", authorize("admin", "accountant"), getClient);
router.patch("/:id/kyc", updateKyc);
router.patch("/:id/assign-accountant", authorize("admin"), assignAccountant);

export default router;
