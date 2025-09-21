"use client";

import { useState } from "react";

export default function Page() {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [input, setInput] = useState("");

  // AI-like Bot Response System
  const getBotResponse = (msg: string) => {
    msg = msg.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
      return "Hello! 👋 I'm your AI Assistant. How can I help you today?";
    }
    if (msg.includes("plan") || msg.includes("budget") || msg.includes("save")) {
      return "💼 It sounds like you want Financial Planning. I can help you create a saving strategy!";
    }
    if (msg.includes("invest") || msg.includes("stock") || msg.includes("profit")) {
      return "📊 You should check out our Investment Advice. We recommend safe and profitable options.";
    }
    if (msg.includes("support") || msg.includes("help")) {
      return "📞 Our customer support is available 24/7 for your assistance.";
    }
    if (msg.includes("risk") || msg.includes("secure") || msg.includes("safe")) {
      return "🔐 Risk Management service will help secure your wealth.";
    }
    if (msg.includes("bye")) {
      return "Goodbye! 👋 Stay financially strong.";
    }

    return "🤖 I'm your AI Financial Assistant. Ask me about planning, investing, or support!";
  };

  // Send Message
  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    const botMsg = { sender: "bot", text: getBotResponse(input) };

    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  // Delete Messages
  const handleDelete = () => {
    setMessages([]);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600">
      {/* Floating Background Icons */}
      <div className="absolute top-10 left-10 text-white text-4xl animate-bounce">💬</div>
      <div className="absolute top-20 right-16 text-white text-4xl animate-pulse">🤖</div>
      <div className="absolute bottom-20 left-14 text-white text-4xl animate-spin">✨</div>
      <div className="absolute bottom-12 right-10 text-white text-4xl animate-bounce">💡</div>

      {/* Chatbot Box */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative z-10">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          AI Financial Chatbot 🤖
        </h1>

        {/* Chat Window */}
        <div className="h-80 overflow-y-auto border rounded-lg p-4 bg-gray-50 mb-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`mb-2 p-2 rounded-lg max-w-xs whitespace-pre-line ${
                msg.sender === "user"
                  ? "bg-blue-500 text-white ml-auto"
                  : "bg-gray-200 text-gray-800 mr-auto"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Ask me something..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-2 border rounded-lg focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700"
          >
            Send
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600"
          >
            🗑
          </button>
        </div>
      </div>
    </div>
  );
}
