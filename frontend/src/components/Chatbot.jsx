
import { useState } from "react";
import axios from "axios";
import { MessageCircle, X, Send } from "lucide-react";

export default function Chatbot({ article }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  async function sendMessage(e) {
    e.preventDefault();

    if (!question.trim()) return;

    const currentQuestion = question;
    setQuestion("");

    setMessages(prev => [
      ...prev,
      { role: "user", text: currentQuestion }
    ]);

    try {
      const response = await axios.post("/api/news/chat", {
        question: currentQuestion,
        content: article?.content || article?.description || ""
      });

      setMessages(prev => [
        ...prev,
        { role: "assistant", text: response.data.answer }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        { role: "assistant", text: "Unable to get an answer." }
      ]);
    }
  }

  return (
    <>
      <button
        className="chat-toggle"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <MessageCircle />}
      </button>

      {open && (
        <div className="chat-window">
          <h3>Ask Pulse</h3>

          <div className="chat-context">
            {article?.title || "No article selected"}
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.role}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <form onSubmit={sendMessage} className="chat-form">
            <input
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Ask about this article..."
            />
            <button type="submit">
              <Send size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
