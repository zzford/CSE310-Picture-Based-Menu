import { Router } from "express";
import { paymentProvider } from "../services/payments.js";

const router = Router();

// POST /orders: TODO validate order, create it in Square, then take payment
router.post("/", async (_req, res) => {
  const result = await paymentProvider.charge(0);
  res.status(501).json({ error: "Not implemented yet", result });
});

export default router;
