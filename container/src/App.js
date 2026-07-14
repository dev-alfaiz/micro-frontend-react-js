import React from 'react';
import './App.css';
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

// Remote modules exposed by the `homepage` and `course` apps.
// These strings (e.g. 'homepage/App') map to the remote entries defined in
// `container/webpack.config.js` under the `remotes` section.
import HomePage from 'homepage/App';
import Course from 'course/App';


function App() {
  return (
    <div className="App">
      <h1>This is container app!</h1>
      <BrowserRouter>
        <nav>
          <ul>
            <li><Link to="/homepage">HomePage App</Link></li>
            <li><Link to="/course">Course App</Link></li>
          </ul>
        </nav>

        <Routes>
          {/* Each route mounts a remote React component imported via Module Federation */}
          <Route path="/homepage" element={<HomePage />} />
          <Route path="/course" element={<Course domain={'container'}/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
