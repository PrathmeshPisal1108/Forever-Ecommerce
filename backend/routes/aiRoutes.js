const express = require("express");
const router = express.Router();

const {
  generateAIResponse,
} = require("../services/geminiService");

router.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const result = await generateAIResponse(prompt);

    res.json({
      success: true,
      response: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "AI request failed",
      error: error.message,
    });
  }
});

module.exports = router;