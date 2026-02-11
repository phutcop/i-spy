export default function RecipientList({ recipients, onRemove }) {
  if (recipients.length === 0) {
    return <p className="muted">No recipients added.</p>;
  }

  return (
    <div className="recipient-list">
      {recipients.map((recipient) => (
        <div key={recipient.id} className="recipient-item">
          <div>
            <strong>{recipient.name}</strong>
            <p className="muted">{recipient.email}</p>
          </div>

          <button onClick={() => onRemove(recipient.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
