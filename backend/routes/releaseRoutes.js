import express from "express";
import {
  getAll,
  createRelease,
  updateSteps,
  updateInfo,
  deleteRelease,
} from "../controllers/releaseController.js";

const router = express.Router();

router.get("/", getAll);
router.post("/", createRelease);
router.patch("/:id/steps", updateSteps);
router.patch("/:id", updateInfo);
router.delete("/:id", deleteRelease);

export default router;