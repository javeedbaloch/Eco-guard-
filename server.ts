import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Body parser with 10mb limit for base64 images
app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not defined.");
      return null;
    }
    ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// In-memory data persistence
const reports = [
  {
    id: "rep-1",
    category: "Illegal Logging",
    location: "-3.4653, -62.2159 · Amazonas, Brazil",
    priority: "High",
    details: "Fresh cut stumps found deep in the Piedmont forest sector.",
    anonymous: true,
    evidenceImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmTUi5SH08akx0eXZZnrkeV2dg_2aM6ZOgMbYeGiAFAGOyWG_vvhU7PTJuFzBRSCTOVPEkI4T76w3CUFJGoFbF9_tjbPZHauVtfqlneKut088H_NrZxrxtxBY8os1bK3Tny9wrER2b3Y-W0YLrze6dWzqQXYzk2ly1ECtPkir71HuVc78djavkvtoJmI5PxIxph0POks3QEMkyVQj2UrrlLWR1sWvvC01VZfMgkN2YvNrNsE0xOhWr",
    timestamp: "Today, 14:20"
  }
];

// 1. Identification Endpoint
app.post("/api/identify", async (req, res) => {
  const { imageBase64, mimeType = "image/jpeg" } = req.body;

  if (!imageBase64) {
    return res.status(400).json({ error: "No image content provided." });
  }

  const client = getGeminiClient();
  if (!client) {
    // Fallback if API key is missing
    return res.json({
      commonName: "Snowy Apollo (Simulated)",
      scientificName: "Parnassius apollo",
      confidence: 95,
      status: "VULNERABLE",
      tip: "Apollo butterflies are indicator species for alpine health. Avoid disturbing the surrounding wildflowers as they rely on specific host plants for reproduction.",
      description: "A beautiful mountain butterfly found in rocky areas, noted for translucent white wings with bold black and red spots. (Add a real GEMINI_API_KEY in Secrets for live AI identification!)"
    });
  }

  try {
    const imagePart = {
      inlineData: {
        mimeType,
        data: imageBase64,
      },
    };

    const promptPart = {
      text: "Analyze this image and identify the plant or animal species. Be as precise as possible. If multiple species are shown, focus on the prominent one. Provide details matching the requested schema.",
    };

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, promptPart] },
      config: {
        systemInstruction: "You are an expert conservationist and taxonomy AI. Identify the species in the image and provide clean, structured botanical or zoological data.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            commonName: { type: Type.STRING, description: "Common English name of the species" },
            scientificName: { type: Type.STRING, description: "Scientific / Latin binomial name" },
            confidence: { type: Type.INTEGER, description: "Confidence score from 0 to 100" },
            status: { 
              type: Type.STRING, 
              description: "Conservation status. Must be exactly one of: LEAST CONCERN, NEAR THREATENED, VULNERABLE, THREATENED, ENDANGERED, CRITICAL" 
            },
            tip: { type: Type.STRING, description: "A conservation or stewardship tip for this species" },
            description: { type: Type.STRING, description: "A highly concise 1-2 sentence description of the species and its habitat" }
          },
          required: ["commonName", "scientificName", "confidence", "status", "tip", "description"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from Gemini API.");
    }

    const data = JSON.parse(resultText);
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Identification error:", error);
    res.status(500).json({ error: "Failed to identify species.", details: error.message });
  }
});

// 2. Chat Assistant Endpoint
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Missing messages array." });
  }

  const client = getGeminiClient();
  if (!client) {
    // Fallback response if API key is missing
    const lastMsg = messages[messages.length - 1]?.parts?.[0]?.text || "";
    return res.json({
      text: `Hello! I am your Eco Guard digital stewardship companion. I can help coordinate rescues, log reports, or teach you about species.\n\n(I'm running in demo mode. For live conversation, please add a \`GEMINI_API_KEY\` in Settings > Secrets.)\n\nYou asked: "${lastMsg}"`
    });
  }

  try {
    // Map the incoming chat history to the Gemini API contents shape
    const formattedContents = messages.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: msg.parts.map((p: any) => ({ text: p.text }))
    }));

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: "You are the Eco Guard AI Assistant, a professional digital conservation coach. You assist users in identifying species, coordinating animal rescues, logging ecological hazards (like logging or fires), and practicing leave-no-trace stewardship. Be enthusiastic, clear, concise, and helpful."
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat error:", error);
    res.status(500).json({ error: "Failed to generate chat response.", details: error.message });
  }
});

// 3. Incident Reports Endpoints
app.get("/api/reports", (req, res) => {
  res.json(reports);
});

app.post("/api/reports", (req, res) => {
  const { category, location, priority, details, anonymous, evidenceImage } = req.body;

  if (!category || !location || !priority || !details) {
    return res.status(400).json({ error: "Missing required report fields." });
  }

  const newReport = {
    id: `rep-${Date.now()}`,
    category,
    location,
    priority,
    details,
    anonymous: !!anonymous,
    evidenceImage: evidenceImage || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400&q=80",
    timestamp: "Just now"
  };

  reports.unshift(newReport);
  res.status(201).json(newReport);
});

// Start the server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Eco Guard Full-Stack Server running at http://localhost:${PORT}`);
  });
}

startServer();
