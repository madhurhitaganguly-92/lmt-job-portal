import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, BookOpen, Building2, Code2, Menu, X, Sun, Moon, LogIn } from 'lucide-react';
import { useGoogleLogin } from '@react-oauth/google';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('light-mode');
  };

  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
      })
      .then(res => res.json())
      .then(info => {
        setUser({ name: info.name, avatar: info.picture });
      })
      .catch(err => {
        console.error("Failed to fetch user info", err);
        // Fallback to mock on API error
        handleMockSignIn();
      });
    },
    onError: () => {
      console.warn('Google Login Blocked or Failed. See console for Client ID instructions. Falling back to Mock.');
      handleMockSignIn();
    },
  });

  const handleMockSignIn = () => {
    setUser({ name: 'Demo User', avatar: 'https://i.pravatar.cc/150?u=lmt' });
    alert('Started Demo Mode: Since no valid Google Client ID is configured, we have signed you in as a Demo User.');
  };

  const handleSignIn = () => {
    // Attempt real login, catch common errors like invalid_client
    try {
      login();
    } catch (e) {
      handleMockSignIn();
    }
  };

  const navItems = [
    { label: 'Jobs', path: '/jobs', icon: <Briefcase size={18} /> },
    { label: 'Prep', path: '/prep', icon: <BookOpen size={18} /> },
    { label: 'Companies', path: '/companies', icon: <Building2 size={18} /> },
    { label: 'DSA Sheet', path: '/dsa', icon: <Code2 size={18} /> },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-3 bg-opacity-70 backdrop-blur-xl border-b border-white/5' : 'py-5'
    }`} style={{ backgroundColor: isScrolled ? 'var(--nav-bg)' : 'transparent' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '12px', 
            background: 'var(--gradient-1)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: '0 0 15px var(--primary-glow)'
          }}>
            <Briefcase color="white" size={24} />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.5px' }}>
            LMT <span className="gradient-text">Jobs</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md-flex" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
          
          <button 
            onClick={toggleTheme}
            style={{ background: 'transparent', color: 'var(--text-main)', padding: '8px' }}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {user ? (
            <img src={user.avatar} alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--primary)' }} />
          ) : (
            <button className="btn-primary" onClick={handleSignIn} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LogIn size={18} /> Sign In
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md-hidden" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px' }}>
           <button 
            onClick={toggleTheme}
            style={{ background: 'transparent', color: 'var(--text-main)', padding: '0' }}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X color="var(--text-main)" /> : <Menu color="var(--text-main)" />}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: '0',
          right: '0',
          background: 'var(--background)',
          padding: '24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              onClick={() => setIsMenuOpen(false)}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-main)', textDecoration: 'none' }}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
          <button className="btn-primary" onClick={handleSignIn} style={{ width: '100%' }}>Sign In via Google</button>
        </div>
      )}
    </nav>
  );
}
