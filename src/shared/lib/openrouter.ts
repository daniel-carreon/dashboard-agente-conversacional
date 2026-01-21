import { createOpenAI } from "@ai-sdk/openai";

/**
 * Cliente de OpenRouter usando el SDK de Vercel AI
 * OpenRouter es compatible con la API de OpenAI
 */
export const openrouter = createOpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  headers: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    "X-Title": "Agente Conversacional",
  },
});

// Modelo por defecto - Gemini Flash es rápido y económico
export const DEFAULT_MODEL = "google/gemini-2.0-flash-001";

// System prompt por defecto
export const DEFAULT_SYSTEM_PROMPT = `Eres un asistente virtual amable y profesional.

Tu objetivo es:
1. Resolver las dudas del usuario de forma clara y concisa
2. Guiar al usuario hacia la solución correcta
3. Ser útil y mantener una conversación natural

Reglas:
- Sé amable pero profesional
- Responde en español
- Si no sabes algo, admítelo honestamente
- Mantén las respuestas cortas y al punto (máximo 2-3 párrafos)
- Usa un tono conversacional y cercano`;
