function Interests({ interests, setInterests, next }) {

  function handleChange(e) {
    const value = e.target.value;

    // Convert comma-separated text into array
    const interestArray = value
      .split(",")
      .map(item => item.trim())
      .filter(item => item !== "");

    setInterests(interestArray);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Enter Your Interests</h2>

      <p>Type your interests separated by commas</p>

      <input
        type="text"
        placeholder="e.g. IoT, AI, Web Development"
        onChange={handleChange}
        style={{ width: "300px", padding: "8px" }}
      />

      <br /><br />

      <button onClick={next}>Start Matching</button>

      <br /><br />

      <strong>Selected Interests:</strong>
      <ul>
        {interests.map((interest, index) => (
          <li key={index}>{interest}</li>
        ))}
      </ul>
    </div>
  );
}

export default Interests;
