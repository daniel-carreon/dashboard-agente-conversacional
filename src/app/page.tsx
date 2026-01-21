import { ChatWindow } from "@/features/chat/components";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Agente Conversacional
          </h1>
          <p className="text-gray-600 text-sm">
            Powered by OpenRouter + Gemini Flash
          </p>
        </div>

        <ChatWindow
          agentName="Asistente Virtual"
          greeting="¡Hola! Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?"
        />
      </div>
    </main>
  );
}
