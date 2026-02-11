import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { saveToStorage, loadFromStorage } from "../utils/storage";
import RecipientForm from "../recipients/RecipientForm";
import RecipientList from "../recipients/RecipientList";
import MessageInput from "../message/MessageInput";
import VariationList from "../message/VariationList";
import { generateVariations, detectFingerprint } from "../utils/fingerprint";
import { pickRandom } from "../utils/random";

export default function Layout() {
  const { user, logout } = useAuth();

  const [recipients, setRecipients] = useState([]);
  const [variations, setVariations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [leakedText, setLeakedText] = useState("");
  const [detectedRecipient, setDetectedRecipient] = useState(null);
  const [showAbout, setShowAbout] = useState(false);

  /* =========================
     THEME SYSTEM
  ========================= */

  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("ispy_theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("ispy_theme", newTheme);
  };

  /* =========================
     STORAGE
  ========================= */

  useEffect(() => {
    const stored = loadFromStorage("ispy_recipients");
    if (stored) setRecipients(stored);
  }, []);

  useEffect(() => {
    saveToStorage("ispy_recipients", recipients);
  }, [recipients]);

  const handleGenerate = (message) => {
    if (!recipients.length) return;
    const generated = generateVariations(message, recipients);
    setVariations(generated);
    setSelected(null);
    setDetectedRecipient(null);
  };

  const handlePickRandom = () => {
    const result = pickRandom(variations);
    setSelected(result);
  };

  const handleExport = () => {
    if (!variations.length) return;

    const blob = new Blob([JSON.stringify(variations, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ispy-variations.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDetect = () => {
    if (!leakedText.trim()) return;

    const index = detectFingerprint(leakedText);
    if (!index) return;

    const matchedVariation = variations.find(
      (v) => v.index === index
    );

    if (!matchedVariation) return;

    const recipient = recipients.find(
      (r) => r.id === matchedVariation.recipientId
    );

    setDetectedRecipient(recipient || null);
  };

  return (
    <div className="layout">
      {/* ================= HEADER ================= */}

      <header>
        <h1>I SPY</h1>

        <div className="header-actions">
          <button className="secondary" onClick={toggleTheme}>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          <span>{user.username}</span>

          <button onClick={logout}>Logout</button>
        </div>
      </header>

      {/* ================= MAIN ================= */}

      <main>
        <section className="section">
          <h2>Recipients</h2>
          <RecipientForm onAdd={(r) => setRecipients([...recipients, r])} />
          <RecipientList
            recipients={recipients}
            onRemove={(id) =>
              setRecipients(recipients.filter((r) => r.id !== id))
            }
          />
        </section>

        <MessageInput
          onGenerate={handleGenerate}
          disabled={!recipients.length}
        />

        <VariationList variations={variations} />

        {variations.length > 0 && (
          <div className="section">
            <div className="control-buttons">
              <button onClick={handlePickRandom}>
                Simulate Leak
              </button>
              <button onClick={handleExport}>
                Export Variations
              </button>
            </div>
          </div>
        )}

        {selected && (
          <div className="section result">
            <h2>Leak Source Identified</h2>
            <p>
              <strong>{selected.recipientName}</strong> is the source.
            </p>
          </div>
        )}

        <div className="section">
          <h2>Detect Leak</h2>
          <textarea
            placeholder="Paste leaked message..."
            value={leakedText}
            onChange={(e) => setLeakedText(e.target.value)}
            rows={4}
          />
          <button onClick={handleDetect}>Analyze</button>

          {detectedRecipient && (
            <div className="result-text">
              <p><strong>Leak Identified</strong></p>
              <p>Name: {detectedRecipient.name}</p>
              <p>Email: {detectedRecipient.email}</p>
            </div>
          )}
        </div>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="app-footer">
        © 2026 | All Rights Reserved | Developed by PIZ
      </footer>

      {/* ================= FLOATING ABOUT BUTTON ================= */}

      <button
        className="about-floating"
        onClick={() => setShowAbout(true)}
      >
        ⓘ
      </button>

      {/* ================= ABOUT MODAL ================= */}

      {showAbout && (
        <div
          className="about-overlay"
          onClick={() => setShowAbout(false)}
        >
          <div
            className="about-modal animated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="about-header">
              <h2>I SPY</h2>
              <p className="about-tagline">
                Precision in the Unnoticed
              </p>
            </div>

            <div className="about-content">
              <div className="about-section">
                <h3>Overview</h3>
                <p>
                  I SPY is a digital fingerprinting simulation built
                  using React. The system generates visually identical
                  message variations containing hidden Unicode patterns.
                </p>
              </div>

              <div className="about-section">
                <h3>Purpose</h3>
                <p>
                  The goal is to demonstrate how subtle character-level
                  differences can be used to trace the origin of a leaked
                  message. Each recipient receives a uniquely encoded
                  version.
                </p>
              </div>

              <div className="about-section">
                <h3>Developed By</h3>
                <p>
                  PIZ – Yashraj Dave  
                  <br />
                  Arav Patel  
                  <br />
                  Vivek Prajapati  
                  <br />
                  (College Project – 2026)
                </p>
              </div>
            </div>

            <button
              className="secondary"
              onClick={() => setShowAbout(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
