import { Comment } from "../models/index.js";

class CommentController {
  async addComment(req, res) {
    const { id } = req.params;
    const { text } = req.body;
    const userId = req.user._id;
    if (!text || !text?.trim() || !id) {
      return res.status(400).send({ message: "Missing fields..." });
    }
    try {
      const comm = await Comment.create({
        text,
        postId: id,
        userId,
      });
      return res.status(201).send(comm);
    } catch (error) {
      return res.status(500).send({ message: "Internal server error" });
    }
  }
  async deleteComment(req, res) {
    const { id } = req.params;
    if (!id) {
      return res.status(400).send({ message: "Missing comment id" });
    }
    const userId = req.user._id;
    try {
      const comment = await Comment.findById(id);
      if (!comment) {
        return res.status(404).send({ message: "Comment not found" });
      }
      if (comment.userId.toString() != userId.toString()) {
        return res.status(409).send({ message: "cannot access!!!" });
      }
      await comment.deleteOne();
      return res.status(200).send({ message: "Comment deleted succesfully" });
    } catch (error) {
      return res.status(500).send({ message: "Internal server error" });
    }
  }
}

export default new CommentController();
