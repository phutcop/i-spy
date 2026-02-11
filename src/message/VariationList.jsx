export default function VariationList({ variations }) {
  if (!variations.length) return null;

  const handleCopy = async (text) => {
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className="section">
      <h2>Generated Variations</h2>

      <div className="variation-list">
        {variations.map((v) => (
          <div key={v.id} className="variation-item">
            <div className="variation-header">
              <strong>{v.recipientName}</strong>
              <button onClick={() => handleCopy(v.text)}>Copy</button>
            </div>

            <p className="monospace">{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
