function Waiting({ name, interests }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>🔍 Finding a match...</h2>

      <p><strong>Name:</strong> {name}</p>

      <p><strong>Your Interests:</strong></p>
      <ul>
        {interests.map((interest, index) => (
          <li key={index}>{interest}</li>
        ))}
      </ul>

      <p>Please wait while we find someone with similar interests.</p>
    </div>
  );
}

export default Waiting;
