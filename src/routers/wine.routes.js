import { Router } from "express";
import * as wineController from "../controllers/wine.controller.js";

const router = Router();

// GET /wines
router.get("/", wineController.getAllWines);

// GET /wines/:id
router.get("/:id", wineController.getWineById);

// POST /wines
router.post("/", wineController.createWine);

// PUT /wines/:id
router.put("/:id", wineController.updateWine);

// DELETE /wines/:id
router.delete("/:id", wineController.deleteWine);

export default router;
