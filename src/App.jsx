import React, { useState } from "react";
import "./App.css";

function App() {
  const [destination, setDestination] = useState("Goa");
  const [budget, setBudget] = useState("15000");
  const [interest, setInterest] = useState("Adventure");
  const [result, setResult] = useState("");

  const generateItinerary = () => {
    setResult(
      `Your Smart trip to ${destination} is planned within ₹${budget}. The itinerary focuses on ${interest}, includes smart recommendations for attractions, food, transport, and adapts with real-time weather and traffic updates.`
    );
  };

  return (
    <div className="page">
      <div className="hero">
        <span className="badge">Smart Travel Planner</span>
        <h1>Plan Smarter Trips with Us</h1>
        <p>
          Create personalized travel itineraries based on destination,
          interests, budget, constraints, and real-time updates.
        </p>
      </div>

      <div className="card">
        <input
          placeholder="Enter Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />

        <select value={interest} onChange={(e) => setInterest(e.target.value)}>
          <option>Adventure</option>
          <option>Food</option>
          <option>Culture</option>
          <option>Nature</option>
          <option>Shopping</option>
          <option>Relaxation</option>
        </select>

        <button onClick={generateItinerary}>Generate Smart Itinerary</button>
      </div>

      {result && (
        <div className="result">
          <h2>Your Personalized Plan</h2>
          <p>{result}</p>
        </div>
      )}

      <div className="features">
        <div>🌦 Real-time Updates</div>
        <div>💰 Budget Friendly</div>
        <div>📍 Personalized Routes</div>
      </div>
    </div>
  );
}

export default App;