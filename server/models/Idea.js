import mongoose from "mongoose";

const ideaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    shortDescription: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    tags: {
      type: String,
    },

    image: {
      type: String,
      required: true,
    },

    budget: {
      type: String,
    },

    audience: {
      type: String,
      required: true,
    },

    problem: {
      type: String,
      required: true,
    },

    solution: {
      type: String,
      required: true,
    },

    userName: {
      type: String,
    },

    userEmail: {
      type: String,
    },
  },

  {
    timestamps: true,
  }
);

const Idea = mongoose.model(
  "Idea",
  ideaSchema
);

export default Idea;