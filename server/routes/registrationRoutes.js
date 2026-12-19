
import { Router } from "express";

import {
  allRegistrations,
  createRegistration,
  myRegistrations,
  createPaymentOrder,
  verifyPayment,
  payRegistration,
} from "../controllers/registrationController.js";

import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);

router.post("/", createRegistration);
router.get("/mine", myRegistrations);

router.post("/:id/create-order", createPaymentOrder);
router.post("/:id/verify-payment", verifyPayment);

// Old demo endpoint is disabled
router.post("/:id/pay", payRegistration);

router.get("/", adminOnly, allRegistrations);

export default router;