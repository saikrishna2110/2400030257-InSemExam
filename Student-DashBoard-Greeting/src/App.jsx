// src/App.jsx
import React from 'react';
import Welcome from './Welcome';
import './App.css';

function App() {
  const students = ['SaiKrishna', 'Vikaas', 'Akhil', 'Argus', 'Dilip'];

  return (
    <div className="app-container">
      <h1>Student Dashboard</h1>
      {students.map((student, index) => (
        <Welcome key={index} name={student} />
      ))}
    </div>
  );
}

export default App;
