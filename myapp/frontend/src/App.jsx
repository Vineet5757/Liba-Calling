import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Authentication from './pages/Authentication';
import SignUp from './pages/SignUp';
import { AuthProvider } from './contexts/authContext';
import Videomeet from './pages/Videomeet';
import HomeComponent from './pages/home';
import History from './pages/History';

export default function App() {
  return (
    <div className="App">
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<Authentication />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/:url" element={<Videomeet />} />
            <Route path="/home" element={<HomeComponent />} />
            <Route path="/history" element={<History />} />

          </Routes>
        </AuthProvider>
      </Router>
    </div>
  );
}
