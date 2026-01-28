import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useState } from "react";
import "./App.css";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null); // base64 image from ChatInput

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    const payload = {
      question: text,
      top_k: 5,
    };

    if (image) {
      payload.image_base64 = image;
    }

    try {
      const response = await fetch("https://edu-rag-backend.onrender.com/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer || "No answer returned.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ Error connecting to backend.",
        },
      ]);
    }

    setLoading(false);
    setImage(null); // reset image after sending
  };

  return (
    <div className="app">
      <Sidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header />
        <ChatWindow messages={messages} loading={loading} />
        <ChatInput onSend={sendMessage} setImage={setImage} />
        <Footer />
      </div>
    </div>
  );
}
