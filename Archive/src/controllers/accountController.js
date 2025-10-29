import mongoose from "mongoose";
import { Follow, User } from "../models/index.js";

class AccountController {
  async searchUsers(req, res) {
    const { text } = req.params;
    const users = await User.find({
      $or: [
        { name: { $regex: text, $options: "i" } },
        { surname: { $regex: text, $options: "i" } },
        { username: { $regex: text, $options: "i" } },
      ],
    }).select("-password");
    return res.status(200).send({ users });
  }

  async getAccount(req, res) {
    const { id } = req.params;
    if (!id) return res.status(404).send({ message: "account not found" });

    const user = await User.aggregate([
      { $match: { _id: id } },
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "to",
          as: "followers",
        },
      },
      {
        $lookup: {
          from: "follows",
          localField: "_id",
          foreignField: "from",
          as: "followings",
        },
      },
      {
        $project: {
          password: 0,
          posts: 0,
          __v: 0,
          "followers.__v": 0,
          "followings.__v": 0,
        },
      },
    ]);

    if (!user || !user[0]) {
      return res.status(404).send({ message: "Not found" });
    }

    return res.status(200).send({ message: "success", user: user[0] });
  }

  async follow(req, res) {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).send({ message: "User not found" });

    if (String(id) === String(req.user._id))
      return res.status(400).send({ message: "Cannot follow yourself" });

    const exists = await Follow.findOne({ from: req.user._id, to: id });
    if (exists) return res.status(400).send({ message: "Already followed" });

    await Follow.create({
      from: req.user._id,
      to: id,
      approad: !user.isPrivate,
    });

    const message = user.isPrivate ? "requested" : "follow success";
    return res.status(200).send({ message });
  }

  async unfollow(req, res) {
    const { id } = req.params;
    const follow = await Follow.findOne({ from: req.user._id, to: id });
    if (!follow)
      return res.status(404).send({ message: "You don't follow this user" });
    await follow.deleteOne();
    return res.status(200).send({ message: "unfollowed" });
  }

  async accept(req, res) {
    const { id } = req.params;
    const follow = await Follow.findOne({ from: id, to: req.user._id });
    if (!follow) return res.status(404).send({ message: "Not found" });
    follow.approad = true;
    await follow.save();
    return res.status(200).send({ message: "accepted" });
  }

  async decline(req, res) {
    const { id } = req.params;
    const follow = await Follow.findOne({ from: id, to: req.user._id });
    if (!follow) return res.status(404).send({ message: "Not found" });
    await follow.deleteOne();
    return res.status(200).send({ message: "request declined" });
  }

  async requests(req, res) {
    const requests = await Follow.find({
      to: req.user._id,
      approad: false,
    }).populate("from", "name surname username avatar");
    return res.status(200).send({ message: "success", requests });
  }
}

export default new AccountController();
