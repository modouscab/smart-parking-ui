"use client";

import { useState } from "react";
import { Message } from "../../types/chat";

export default function ChatContainer() {

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSendMessage() {

  if (!input.trim()) return;

  const question = input;

  const userMessage: Message = {
    role: "user",
    content: question,
  };

  setMessages((prev) => [...prev, userMessage]);

  setInput("");

  setLoading(true);

  // index futur du message assistant
  const assistantIndex = messages.length + 1;

  // placeholder assistant vide
  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content: "",
    },
  ]);

  try {

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/ai/chat`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: "user1",
          question,
        }),
      }
    );

    if (!response.body) {
      throw new Error("No response body");
    }

    const reader = response.body.getReader();

    const decoder = new TextDecoder();

    let done = false;

    while (!done) {

      const result = await reader.read();

      done = result.done;

      const chunk = decoder.decode(result.value || new Uint8Array());

      // nettoyer format SSE
      const cleanedChunk = chunk
        .replace(/data:/g, "")
        .replace(/:flush/g, "")
        .replace(/\n/g, "");

      if (!cleanedChunk) continue;

      setMessages((prev) => {

        const updated = [...prev];

        updated[assistantIndex] = {
          ...updated[assistantIndex],
          content:
            updated[assistantIndex].content +
            cleanedChunk,
        };

        return updated;
      });
    }

  } catch (error) {

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          "An error occurred while contacting the AI service.",
      },
    ]);

  } finally {

    setLoading(false);
  }
}

  return (
    <div className="flex h-screen flex-col bg-gray-100">

      {/* Header */}
      <header className="border-b bg-white p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-800">
          Smart Parking AI Assistant
        </h1>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto p-4">

        <div className="space-y-4">

          {messages.map((message, index) => (
            

            <div
              key={index}
              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-xl rounded-2xl px-4 py-3 shadow ${
                  message.role === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-white text-gray-800"
                }`}
              >
                {message.content}
              </div>

            </div>

          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="max-w-xl rounded-2xl bg-white px-4 py-3 text-gray-800 shadow">
                AI is typing...
              </div>
            </div>
          )}

        </div>

      </main>

      {/* Input */}
      <footer className="border-t bg-white p-4">

        <div className="flex gap-2">

          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSendMessage}
            className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Send
          </button>

        </div>

      </footer>

    </div>
  );
}