const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/chat", (req, res) => {
  const userMessage = req.body.message;

  const reply = "You said: " + userMessage;

  res.json({ reply });
});

app.listen(5001, () => console.log("Server running on port 5001"));