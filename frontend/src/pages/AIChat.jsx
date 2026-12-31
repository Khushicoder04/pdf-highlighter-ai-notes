import { useState } from "react";
import {
  Sparkles, Send, Plus, MessageSquare,
  Bot, User, Copy, Trash2
} from "lucide-react";

const initialMessages = [
  {
    role: "assistant",
    text: "Hello! I'm your AI study assistant. Ask me anything about your study material, concepts or uploaded PDFs.",
  },
];

export default function AIChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    const question = input.trim();
    if (!question) return;

    setMessages((current) => [
      ...current,
      { role: "user", text: question },
      {
        role: "assistant",
        text: "I'm currently running in frontend demo mode. Once the AI backend is connected, I'll answer this question using your uploaded PDF and provide relevant explanations.",
      },
    ]);

    setInput("");
  };

  const startNewChat = () => {
    setMessages(initialMessages);
    setInput("");
  };

  return (
    <div className="ai-chat-page">
      <div className="page-heading">
        <div>
          <h1>AI Study Chat</h1>
          <p>Ask questions, understand concepts and learn faster.</p>
        </div>
        <button className="secondary-btn" onClick={startNewChat}>
          <Plus size={17} />
          New chat
        </button>
      </div>

      <div className="chat-layout">
        <aside className="chat-history-panel">
          <div className="chat-history-heading">
            <MessageSquare size={18} />
            <strong>Conversations</strong>
          </div>

          <button className="chat-history-item active">
            <MessageSquare size={16} />
            <span>Current conversation</span>
          </button>

          <div className="chat-context-card">
            <Sparkles size={19} />
            <strong>Study with AI</strong>
            <p>Get explanations and answers from your study materials.</p>
          </div>
        </aside>

        <section className="chat-main-panel">
          <div className="chat-context-header">
            <div className="chat-bot-avatar">
              <Bot size={21} />
            </div>
            <div>
              <strong>AI Study Assistant</strong>
              <span>Frontend demo mode</span>
            </div>
            <span className="chat-model-tag">AI Assistant</span>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div
                className={`chat-message ${message.role}`}
                key={index}
              >
                <div className="chat-message-avatar">
                  {message.role === "assistant" ? <Bot size={18} /> : <User size={18} />}
                </div>

                <div className="chat-message-body">
                  <span>{message.role === "assistant" ? "AI Assistant" : "You"}</span>
                  <p>{message.text}</p>

                  {message.role === "assistant" && (
                    <button
                      className="chat-copy-btn"
                      title="Copy answer"
                      onClick={() => navigator.clipboard?.writeText(message.text)}
                    >
                      <Copy size={14} />
                      Copy
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <div className="chat-input-box">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask anything about your study material..."
                rows={1}
              />
              <button
                className="chat-send-btn"
                onClick={sendMessage}
                disabled={!input.trim()}
                title="Send message"
              >
                <Send size={18} />
              </button>
            </div>
            <p>Press Enter to send · Shift + Enter for a new line</p>
          </div>
        </section>
      </div>
    </div>
  );
}