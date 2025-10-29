import express from "express";
import { env } from "./src/config/env.js";
import { connectDb, disconnectDb } from "./src/config/db.js";
import { userRouter } from "./src/routes/user.js";
import { accountRouter } from "./src/routes/account.js";
import postRouter from "./src/routes/post.js";
import commentRouter from "./src/routes/comment.js";


const app = express();

app.use(express.urlencoded());
app.use(express.json());
app.use(express.static("public/uploads"));

app.use("/auth", userRouter);
app.use("/account", accountRouter);
app.use("/posts", postRouter);
app.use("/comments", commentRouter);
app.listen(env.PORT, async () => {
  console.log(`Server started on: http://localhost:${env.PORT}`);
  await connectDb();
  console.log("Mongo Connected!");
});

process.on("SIGINT", () => disconnectDb());
process.on("SIGTERM", () => disconnectDb());
