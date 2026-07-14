// Root component for the `course` remote. This file is exposed as `./App`
// in the course webpack config so the container can import `course/App`.
import './App.css';
import React from 'react';
import Course from './Components/Course';

function App() {
  return (
    <div className="App">
      <h1>This is course app!</h1>
      <Course />
    </div>
  );
}

export default App;
