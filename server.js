import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await axios.post(
      "https://api.stability.ai/v2beta/stable-image/generate/sdxl",
      {
        prompt: `cinematic, ultra detailed, dramatic lighting, ${prompt}`,
        output_format: "png"
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.STABILITY_API_KEY}`,
          Accept: "application/json",
          "Content-Type": "application/json"
        }
      }
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Image generation failed" });
  }
});

app.listen(3000, () => {
  console.log("CyberImageAI backend running");
});
