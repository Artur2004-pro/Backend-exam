import mongoose from "mongoose";

const followSchema = new mongoose.Schema({
  from: { type: mongoose.Types.ObjectId, ref: "User" },
  to: { type: mongoose.Types.ObjectId, ref: "User" },
  approad: { type: Boolean, default: true },
});

export default mongoose.model("Follow", followSchema);
