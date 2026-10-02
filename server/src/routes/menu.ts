import { Router } from "express";
import { readFileSync } from "node:fs";

const router = Router();

// GET /menu: returns seed menu until Square catalog is connected
router.get("/", (_req, res) => {
  const menu = JSON.parse(
    readFileSync(new URL("../data/menu.json", import.meta.url), "utf-8")
  );
  res.json(menu);
});

// PATCH /menu/availability: TODO staff toggles an item/option on or off
router.patch("/availability", (_req, res) => {
  res.status(501).json({ error: "Not implemented yet" });
});

export default router;
