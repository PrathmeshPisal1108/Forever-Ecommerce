const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: process.env.GEMINI_API_BASE_URL,
});

const generateAIResponse = async (prompt) => {
  try {
    const response = await client.chat.completions.create({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return response.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Gemini Web2API Error:", error.message);
    throw error;
  }
};

module.exports = {
  generateAIResponse,
};