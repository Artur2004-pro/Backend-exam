import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  text: { type: String, required: [true, "Missing content"] },
  userId: { type: mongoose.Types.ObjectId, ref: "User" },
  postId: { type: mongoose.Types.ObjectId, ref: "Post" },
});

export default mongoose.model("Comment", commentSchema);
