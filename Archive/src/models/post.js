import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  description: String,
  userId: { type: mongoose.Types.ObjectId, ref: "User" },
  images: [{ type: String }],
  comments: [{ type: mongoose.Types.ObjectId, ref: "Comment"}],
  likes: { type: Number, default: 0 },
});

export default mongoose.model("Post", postSchema);
