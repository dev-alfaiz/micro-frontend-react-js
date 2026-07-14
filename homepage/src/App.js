// The root component for the `homepage` remote.
// This file is exposed by Module Federation as `./App` (see webpack.config.js)
// so that the host/container can import `homepage/App` at runtime.
import React from 'react';
import './App.css';
import HomePage from './Components/HomePage';

function App() {
  return (
    <div className="App">
      <h1>This is homepage app!</h1>
      <HomePage />
    </div>
  );
}

export default App;
