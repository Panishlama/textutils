import './App.css';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import About from './components/About';
import { useState } from 'react';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {

  // Alert State
  const [alert, setAlert] = useState();

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1000);
  };

  // Mode State
  const [mode, setMode] = useState('light');

  // Remove all bg-* classes
  const removeBodyClasses = () => {
    document.body.classList.remove(
      'bg-light',
      'bg-dark',
      'bg-warning',
      'bg-danger',
      'bg-success',
      'bg-primary'
    );
  };

  // Color theme changer
  const changeColor = (color) => {
    removeBodyClasses();
    document.body.classList.add('bg-' + color);
  };

  // Dark mode toggle
  const toggleMode = () => {
    removeBodyClasses();

    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#343a40';
      document.body.style.color = 'white';
      showAlert("Dark mode enabled", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
      showAlert("Light mode enabled", "success");
    }
  };

  return (
    <>
      <Router>
        <nav className={`navbar navbar-expand-lg navbar-${mode} bg-${mode}`}>
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">TextUtils</Link>

            <button className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent">
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/about">About</Link>
                </li>
              </ul>

              {/* Color Boxes */}
              <div className="d-flex">

                <div
                  className="bg-primary rounded mx-1"
                  onClick={() => changeColor('primary')}
                  style={{ height: "25px", width: "25px", cursor: "pointer" }}>
                </div>

                <div
                  className="bg-success rounded mx-1"
                  onClick={() => changeColor('success')}
                  style={{ height: "25px", width: "25px", cursor: "pointer" }}>
                </div>

                <div
                  className="bg-danger rounded mx-1"
                  onClick={() => changeColor('danger')}
                  style={{ height: "25px", width: "25px", cursor: "pointer" }}>
                </div>

                <div
                  className="bg-warning rounded mx-1"
                  onClick={() => changeColor('warning')}
                  style={{ height: "25px", width: "25px", cursor: "pointer" }}>
                </div>

              </div>

              {/* Dark Mode Switch */}
              <div className={`form-check form-switch text-${mode === 'light' ? 'dark' : 'light'} mx-3`}>
                <input className="form-check-input" onClick={toggleMode} type="checkbox" id="switchCheckDefault" />
                <label className="form-check-label" htmlFor="switchCheckDefault">
                  Enable DarkMode
                </label>
              </div>
            </div>
          </div>
        </nav>

        <Alert alert={alert} />

        <div className="container my-3">
          <Routes>
            <Route exact path="/about" element={<About mode={mode} />} />
            <Route exact path="/" element={<TextForm showAlert={showAlert} heading="Enter the text to analyze below" mode={mode} />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
