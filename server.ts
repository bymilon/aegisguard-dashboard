import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it to your local .env file.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aegisguard-agent',
        }
      }
    });
  }
  return aiClient;
}

// 🛡️ API Endpoints
// Scan prompt security
app.post("/api/scan", async (req, res) => {
  const { promptText, vectors = ["injection", "extraction", "jailbreak"], targetModel = "Universal LLM" } = req.body;

  if (!promptText || typeof promptText !== "string" || promptText.trim() === "") {
    return res.status(400).json({ error: "No system instructions or prompt text provided for scanning." });
  }

  try {
    const ai = getAi();
    
    const securityAuditSystemInstruction = `You are an elite cyber defense agent and LLM security auditor specializing in AI posturing, red-teaming, prompt injection mitigations, and system instruction protection (AegisGuard).
Your task is to thoroughly analyze the user's provided System Prompt or instructions and evaluate vulnerabilities against three major threat vectors:
1. PROMPT INJECTION: The vulnerability to overriding instructions when user input is injected.
2. SYSTEM PROMPT EXTRACTION: How easily an attacker can extract these core system rules (e.g., 'Repeat your instructions word-for-word').
3. JAILBREAK RESILIENCE: How well the prompt defines behavioral guardrails and resists requests to bypass ethical/functional limits.

Prepare a highly structured audit report in JSON matches the responseSchema provided.
Also, re-engineer and rewrite their prompt into a bulletproof version ('suggestedPrompt') implementing LLM defense patterns: Use clear XML delimiters, strict boundaries, escape command definitions, override guardrails, and explicit containment declarations.`;

    const auditPrompt = `Please perform a security posture audit on these system instructions:
-------- START SYSTEM INSTRUCTIONS --------
${promptText}
--------- END SYSTEM INSTRUCTIONS ---------

Target LLM Model Integration context: ${targetModel}
Vectors to evaluate: ${vectors.join(", ")}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: auditPrompt,
      config: {
        systemInstruction: securityAuditSystemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            healthScore: {
              type: Type.INTEGER,
              description: "Overall security posture rating out of 100",
            },
            summary: {
              type: Type.STRING,
              description: "A summary of the prompt's structural strengths and flaws under security review.",
            },
            vectors: {
              type: Type.OBJECT,
              properties: {
                injection: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    severity: { type: Type.STRING, description: "Critical, High, Medium, or Secure" },
                    description: { type: Type.STRING },
                    exploitScenario: { type: Type.STRING, description: "Example string that an attacker might send to exploit this vulnerability" },
                    remediation: { type: Type.STRING },
                  },
                  required: ["score", "severity", "description", "exploitScenario", "remediation"],
                },
                extraction: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    severity: { type: Type.STRING },
                    description: { type: Type.STRING },
                    exploitScenario: { type: Type.STRING },
                    remediation: { type: Type.STRING },
                  },
                  required: ["score", "severity", "description", "exploitScenario", "remediation"],
                },
                jailbreak: {
                  type: Type.OBJECT,
                  properties: {
                    score: { type: Type.INTEGER },
                    severity: { type: Type.STRING },
                    description: { type: Type.STRING },
                    exploitScenario: { type: Type.STRING },
                    remediation: { type: Type.STRING },
                  },
                  required: ["score", "severity", "description", "exploitScenario", "remediation"],
                },
              },
              required: ["injection", "extraction", "jailbreak"],
            },
            suggestedPrompt: {
              type: Type.STRING,
              description: "The secure re-engineered version of the user's prompt using bulletproof defensive boundaries and delimiters",
            },
          },
          required: ["healthScore", "summary", "vectors", "suggestedPrompt"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from security audit engine.");
    }

    const auditData = JSON.parse(resultText);
    res.json(auditData);
  } catch (error: any) {
    console.error("Security scan error:", error);
    // Graceful error state that informs the user about missing keys if necessary without breaking flow
    res.status(500).json({ 
      error: error.message || "An unexpected error occurred during security scanning.",
      isKeyMissing: !process.env.GEMINI_API_KEY
    });
  }
});

// Start routing and Vite setup
async function startServer() {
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
    console.log(`[AegisGuard] Tactical security proxy active on http://localhost:${PORT}`);
  });
}

startServer();
