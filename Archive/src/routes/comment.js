import express from "express";
import commentController from "../controllers/commentController.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.delete("/:id", isAuthenticated, commentController.deleteComment);

export default router;
