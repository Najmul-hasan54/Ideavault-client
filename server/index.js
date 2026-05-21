import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "./models/User.js";
import Idea from "./models/Idea.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// MONGODB CONNECT
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });


// HOME ROUTE
app.get("/", (req, res) => {
  res.send("IdeaVault Server Running");
});


// REGISTER
app.post("/register", async (req, res) => {

  try {

    const {
      name,
      email,
      photo,
      password,
    } = req.body;

    const exist = await User.findOne({
      email,
    });

    if (exist) {
      return res.status(400).json({
        message: "User Already Exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      photo,
      password: hashedPassword,
    });

    res.json(user);

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
    });

  }
});


// LOGIN
app.post("/login", async (req, res) => {

  try {

    const { email, password } =
      req.body;

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.json({
      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        photo: user.photo,
      },
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
    });

  }
});


// ADD IDEA
app.post("/ideas", async (req, res) => {

  try {

    const idea = await Idea.create(
      req.body
    );

    res.json(idea);

  } catch (error) {

    res.status(500).json({
      message: "Failed To Add Idea",
    });

  }
});


// GET ALL IDEAS
app.get("/ideas", async (req, res) => {

  try {

    const ideas = await Idea.find().sort({
      createdAt: -1,
    });

    res.json(ideas);

  } catch (error) {

    res.status(500).json({
      message: "Failed To Get Ideas",
    });

  }
});


// GET SINGLE IDEA
app.get("/ideas/:id", async (req, res) => {

  try {

    const idea = await Idea.findById(
      req.params.id
    );

    res.json(idea);

  } catch (error) {

    res.status(500).json({
      message: "Idea Not Found",
    });

  }
});


// MY IDEAS
app.get("/my-ideas/:email", async (req, res) => {

  try {

    const ideas = await Idea.find({
      userEmail: req.params.email,
    });

    res.json(ideas);

  } catch (error) {

    res.status(500).json({
      message: "Failed",
    });

  }
});


// DELETE IDEA
app.delete("/ideas/:id", async (req, res) => {

  try {

    await Idea.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Idea Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: "Delete Failed",
    });

  }
});

// UPDATE IDEA
app.put("/ideas/:id", async (req, res) => {

  try {

    const updatedIdea =
      await Idea.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(updatedIdea);

  } catch (error) {

    res.status(500).json({
      message: "Update Failed",
    });

  }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On ${PORT}`
  );
});
// ADD COMMENT
app.post("/comments", async (req, res) => {

  try {

    const comment =
      await Comment.create(req.body);

    res.json(comment);

  } catch (error) {

    res.status(500).json({
      message: "Failed To Add Comment",
    });

  }
});


// GET COMMENTS
app.get(
  "/comments/:ideaId",
  async (req, res) => {

    try {

      const comments =
        await Comment.find({
          ideaId: req.params.ideaId,
        }).sort({
          createdAt: -1,
        });

      res.json(comments);

    } catch (error) {

      res.status(500).json({
        message: "Failed To Get Comments",
      });

    }
  }
);


// DELETE COMMENT
app.delete(
  "/comments/:id",
  async (req, res) => {

    try {

      await Comment.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message: "Comment Deleted",
      });

    } catch (error) {

      res.status(500).json({
        message: "Delete Failed",
      });

    }
  }
);