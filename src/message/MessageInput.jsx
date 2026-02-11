import { useState } from "react";

export default function MessageInput({ onGenerate, disabled }) {
  const [message, setMessage] = useState("");

  const handleGenerate = () => {
    if (!message.trim()) return;
    onGenerate(message);
  };

  return (
    <div className="section">
      <h2>Message</h2>

      <textarea
        placeholder="Enter base message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
      />

      <button onClick={handleGenerate} disabled={disabled}>
        Generate Variations
      </button>
    </div>
  );
}
