import { streamText } from "ai";
import { openrouter, DEFAULT_MODEL, DEFAULT_SYSTEM_PROMPT } from "@/shared/lib/openrouter";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    // Validar que haya mensajes
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Se requieren mensajes" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Llamar al modelo con streaming
    const result = streamText({
      model: openrouter(DEFAULT_MODEL),
      system: DEFAULT_SYSTEM_PROMPT,
      messages,
      maxTokens: 500,
      temperature: 0.7,
    });

    // Retornar el stream
    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Error en /api/chat:", error);

    // Manejar error de API key
    if (error instanceof Error && error.message.includes("API key")) {
      return new Response(
        JSON.stringify({ error: "API key de OpenRouter no configurada" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Error procesando el mensaje" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
