import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages, loading }) {
  if (messages.length === 0) {
    return (
      <div className="chat-window">
        <div className="welcome">
          <h1>Hi 👋 I’m your Educational Chatbot</h1>
          <p>
            Ask questions from your documents or upload an image to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      {messages.map((msg, i) => (
        <MessageBubble key={i} role={msg.role} text={msg.text} />
      ))}

      {loading && <MessageBubble role="assistant" text="Typing..." />}
    </div>
  );
}
