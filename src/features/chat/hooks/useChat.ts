"use client";

import { useChat as useVercelChat } from "ai/react";

/**
 * Hook personalizado que envuelve useChat de Vercel AI SDK
 * Proporciona una interfaz simple para el chat con streaming
 */
export function useChat() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
    reload,
    stop,
    setMessages,
  } = useVercelChat({
    api: "/api/chat",
    onError: (error) => {
      console.error("Error en chat:", error);
    },
  });

  // Limpiar la conversación
  const clearMessages = () => {
    setMessages([]);
  };

  return {
    // Estado
    messages,
    input,
    isLoading,
    error: error?.message || null,

    // Acciones
    handleInputChange,
    handleSubmit,
    reload,
    stop,
    clearMessages,
  };
}
