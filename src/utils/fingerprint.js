const INVISIBLE_MAP = [
  "\u200B", // zero-width space
  "\u200C", // zero-width non-joiner
  "\u200D", // zero-width joiner
  "\u2060", // word joiner
];

function encodeIndex(index) {
  const binary = index.toString(2).padStart(4, "0");
  return binary
    .split("")
    .map((bit) => (bit === "1" ? INVISIBLE_MAP[1] : INVISIBLE_MAP[0]))
    .join("");
}

function injectAtIntervals(text, payload) {
  const midpoint = Math.floor(text.length / 2);
  return text.slice(0, midpoint) + payload + text.slice(midpoint);
}

export function generateVariations(baseText, recipients) {
  return recipients.map((recipient, index) => {
    const encoded = encodeIndex(index + 1);
    const fingerprinted = injectAtIntervals(baseText, encoded);

    return {
      id: crypto.randomUUID(),
      recipientId: recipient.id,
      recipientName: recipient.name,
      text: fingerprinted,
      fingerprint: encoded,
      index: index + 1,
    };
  });
}

export function detectFingerprint(text) {
  const extracted = [...text].filter((char) =>
    INVISIBLE_MAP.includes(char)
  );

  if (!extracted.length) return null;

  const binary = extracted
    .map((char) => (char === INVISIBLE_MAP[1] ? "1" : "0"))
    .join("");

  return parseInt(binary, 2);
}
