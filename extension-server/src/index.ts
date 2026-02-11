import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "./model/user.ts";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./DB.ts";
import { newsRouter } from "./news/newsRouter.ts";
import { tokenExtractor } from "./middleware/tokenExtract.ts";
import { AiRouter } from "./ai/aiRouter.ts";
const app = express();
app.use(express.json());
app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.header("Access-Control-Allow-Credentials", "true");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");

  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.get("/", (req, res) => {
  res.send("hello");
});

//configs phase


app.post("/update", tokenExtractor, async (req, res) => {
  try {
    const { topics, regions, sources, notificationFreq } = req.body;
    const id = req.userId!;

    const updated = await User.findByIdAndUpdate(
      id,
      {
        topics,
        regions,
        sources,
        notificationFreq,
      },
      { new: true }
    );

    if (!updated) {
      return res.status(400).json({ msg: "Token expired, please relogin" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: "Update failed" });
  }
});

app.use("/news", newsRouter);

app.use("/ai", AiRouter);

app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ msg: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!);

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ msg: "Signup failed" });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!);

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ msg: "Login failed" });
  }
});

app.listen(3000, () => {
  connectDB();
  console.log("http://localhost:3000");
});
