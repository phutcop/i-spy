import { useState } from "react";

export default function RecipientForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) return;

    const newRecipient = {
      id: crypto.randomUUID(),
      name,
      email,
    };

    onAdd(newRecipient);

    setName("");
    setEmail("");
  };

  return (
    <form className="recipient-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}
