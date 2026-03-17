import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Prep from './pages/Prep';
import Companies from './pages/Companies';
import DSAPrep from './pages/DSAPrep';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/prep" element={<Prep />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/dsa" element={<DSAPrep />} />
          </Routes>
        </main>
        
        <footer style={{ padding: '60px 0', borderTop: '1px solid var(--border)', marginTop: '80px', background: 'rgba(0,0,0,0.3)' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
            <div>
              <h3 style={{ marginBottom: '20px' }}>LMT Jobs</h3>
              <p style={{ color: 'var(--text-muted)' }}>Empowering the next generation of tech talent through preparation and opportunity.</p>
            </div>
            <div>
              <h4 style={{ marginBottom: '20px' }}>Platform</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>Job Portal</li>
                <li>Practice Problems</li>
                <li>Interview Sheet</li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '20px' }}>Resources</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>Blog</li>
                <li>Common Patterns</li>
                <li>Mock Tests</li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '20px' }}>Company</h4>
              <ul style={{ listStyle: 'none', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li>About Us</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
          <div className="container" style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © 2026 LMT Jobs Inc. All rights reserved.
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
