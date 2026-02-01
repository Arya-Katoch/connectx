function Profile({ name, setName, next }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Profile</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={next}>Next</button>
    </div>
  );
}

export default Profile;
