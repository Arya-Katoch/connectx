import { useState } from "react";
import Profile from "./components/Profile";
import Interests from "./components/Interests";
import Waiting from "./components/Waiting";

function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [interests, setInterests] = useState([]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>ConnectX</h1>
      <p>Interest-based tech video chat platform</p>

      {step === 1 && (
        <Profile
          name={name}
          setName={setName}
          next={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <Interests
          interests={interests}
          setInterests={setInterests}
          next={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <Waiting
          name={name}
          interests={interests}
        />
      )}
    </div>
  );
}

export default App;
