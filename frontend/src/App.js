import React, { useState, useEffect } from 'react';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BookTable from './pages/BookTable';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState(null);

  // Check for existing token on load
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    const userId = localStorage.getItem('userId');

    if (token && userName) {
      setUser({ token, name: userName, email: userEmail, id: userId });
      setCurrentPage('dashboard');
    }
  }, []);

  // Handle successful login/register
  const handleAuthSuccess = (authData) => {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('userName', authData.name);
    localStorage.setItem('userEmail', authData.email);
    localStorage.setItem('userId', authData.userId);

    setUser(authData);
    setCurrentPage('dashboard');
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userId');

    setUser(null);
    setCurrentPage('landing');
  };

  // Handle get started - go to login
  const handleGetStarted = () => {
    setCurrentPage('login');
  };

  // Render navigation (only show after landing)
  const renderNavbar = () => {
    if (currentPage === 'landing') {
      return (
        <nav className="navbar navbar-transparent">
          <a href="/" className="navbar-brand">The Grand Elegance</a>
          <div className="navbar-links">
            <a href="#login" onClick={() => setCurrentPage('login')}>Login</a>
            <a href="#register" onClick={() => setCurrentPage('register')}>Register</a>
          </div>
        </nav>
      );
    }

    if (!user) {
      return (
        <nav className="navbar">
          <a href="/" className="navbar-brand" onClick={() => setCurrentPage('landing')}>The Grand Elegance</a>
          <div className="navbar-links">
            <a href="#login" onClick={() => setCurrentPage('login')}>Login</a>
            <a href="#register" onClick={() => setCurrentPage('register')}>Register</a>
          </div>
        </nav>
      );
    }

    return (
      <nav className="navbar">
        <a href="/" className="navbar-brand" onClick={() => setCurrentPage('landing')}>The Grand Elegance</a>
        <div className="navbar-links">
          <a href="#dashboard" onClick={() => setCurrentPage('dashboard')}>My Reservations</a>
          <a href="#book" onClick={() => setCurrentPage('book')}>Book Table</a>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>
    );
  };

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing onGetStarted={handleGetStarted} />;
      case 'login':
        return <Login onLogin={handleAuthSuccess} onSwitchToRegister={() => setCurrentPage('register')} />;
      case 'register':
        return <Register onRegister={handleAuthSuccess} onSwitchToLogin={() => setCurrentPage('login')} />;
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'book':
        return <BookTable user={user} onBookingComplete={() => setCurrentPage('dashboard')} />;
      default:
        return <Landing onGetStarted={handleGetStarted} />;
    }
  };

  const appClass = currentPage === 'landing' ? 'app landing-bg' : 'app auth-bg';

  return (
    <div className={appClass}>
      {renderNavbar()}
      <div className={`container ${currentPage === 'landing' ? 'landing-container' : ''}`}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;