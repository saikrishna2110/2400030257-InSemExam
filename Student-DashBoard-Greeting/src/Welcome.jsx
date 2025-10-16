// src/Welcome.jsx
import React from 'react';

function Welcome({ name }) {
  return (
    <div className="welcome-message">
      <h2>Hearty Welcome, {name}</h2>
    </div>
  );
}

export default Welcome;
