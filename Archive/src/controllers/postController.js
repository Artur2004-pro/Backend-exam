import { Post } from "../models/index.js";

class PostController {
  async getPost(req, res) {
    const { id } = req.params;
    if (!id) {
      return res.status(400).send({ message: "Missing post id" });
    }
    try {
      const post = await Post.aggregate([
        {
          $lookup: {
            from: "comments",
            localField: "_id",
            foreignField: "postId",
            as: "comments",
            pipeline: [
              {
                $match: {},
              },
            ],
          },
        },
      ]);
      return res.status(200).send(post);
    } catch (error) {
      console.log(error);
      return res.status(500).send({ message: "Internal server error" });
    }
  }
  async addPost(req, res) {
    const { files } = req;
    const { description } = req.body;
    if (!files || !files.length) {
      return res.status(400).send({ message: "Missing images" });
    }
    if (!description || !description.trim()) {
      return res.status(400).send({ message: "Missing description" });
    }
    try {
      const images = files.map((file) => file.path);
      const post = await Post.create({
        images,
        userId: req.user._id,
        description,
      });
      return res.status(201).send(post);
    } catch (error) {
      return res.status(500).send({ message: "Internal server error" });
    }
  }
}

export default new PostController();
