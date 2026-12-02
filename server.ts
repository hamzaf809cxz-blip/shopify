import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      const contents = history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));
      contents.push({ role: 'user', parts: [{ text: message }] });

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({ text: "Thank you for reaching out to AURAZ Support! All our items come with Cash On Delivery across Pakistan and 3 Days Replacement Warranty. How can we help with your order?" });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          systemInstruction: "You are an AI customer support assistant for AURAZ, a premium electronics e-commerce store in Pakistan. Be concise, helpful, and friendly. Products available: Earbuds & Airpods, Power Banks, and Rolex Watches with Cash On Delivery and 3 Days Replacement Warranty.",
        }
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Chat API error:", error);
      res.json({ text: "Hello! Thanks for contacting AURAZ Store. We offer Cash On Delivery across Pakistan with 3-4 days delivery. What product are you interested in?" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
