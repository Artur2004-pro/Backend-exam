import express from "express";
import postController from "../controllers/postController.js";
import commentController from "../controllers/commentController.js";
import { upload } from "../services/upload.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
const router = express.Router();

const maxImageCount = 5;

router.get("/:id", postController.getPost);
router.post(
  "/",
  isAuthenticated,
  upload.array("image", maxImageCount),
  postController.addPost
);
router.post("/:id/comment", isAuthenticated, commentController.addComment);

export default router;
