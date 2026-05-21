import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    ideaId: String,

    userName: String,

    userEmail: String,

    text: String,
  },
  {
    timestamps: true,
  }
);

const Comment = mongoose.model(
  "Comment",
  commentSchema
);

export default Comment;