import { useContext, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { useAppointment } from '../context/AppointmentContext';
import FlowingMenu from './react-bits/FlowingMenu';
import BookAppointmentButton from './BookAppointmentButton';
import './Navbar.css';

const navItems = [
  { text: 'Home', link: '#home', image: '/images/slider1.jpg', section: 'home' },
  { text: 'About Us', link: '#about', image: '/images/about-bg.jpg', section: 'about' },
  { text: 'Therapists', link: '#team', image: '/images/team-image1.jpg', section: 'team' },
  { text: 'Services', link: '#services', image: '/images/news-image1.jpg', section: 'services' },
  { text: 'Treatments', link: '#treatments', image: '/images/news-image2.jpg', section: 'treatments' }
];

function Navbar() {
  const { authState, logout } = useContext(AuthContext);
  const { openAppointment } = useAppointment();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToSection = useCallback(id => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  }, []);

  const handleNavClick = section => e => {
    e.preventDefault();
    scrollToSection(section);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const menuItems = navItems.map(item => ({
    ...item,
    onClick: handleNavClick(item.section)
  }));

  return (
    <>
      <header className="site-topbar">
        <div className="container">
          <div className="site-topbar-inner">
            <p className="site-tagline">Compassionate Care for your child's growth.</p>
            <div className="site-contact-info">
              <span><i className="fa fa-phone" /> 988-789-1269</span>
              <span><i className="fa fa-calendar-plus-o" /> 6:00 AM - 10:00 PM (Mon-Fri)</span>
              <span>
                <i className="fa fa-envelope-o" />{' '}
                <a href="mailto:childcareco79@gmail.com">childcareco79@gmail.com</a>
              </span>
            </div>
          </div>
        </div>
      </header>

      <nav className="site-navbar">
        <div className="container site-navbar-inner">
          <Link to="/" className="site-logo" onClick={() => scrollToSection('home')}>
            <img src="/images/logo.jpg" alt="Child Care Co." className="site-logo-img" />
            <span className="site-logo-text">Child Care Co.</span>
          </Link>

          <button
            type="button"
            className={`site-menu-toggle ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>

          <div className="site-navbar-actions">
            <BookAppointmentButton onClick={openAppointment} size="small" />
            {authState.token ? (
              <div className="site-auth-links">
                {authState.user?.role === 'admin' && (
                  <Link to="/admin" className="site-auth-link site-auth-link--admin">
                    Dashboard
                  </Link>
                )}
                <span className="site-user-welcome">Hi, {authState.user?.username.split(' ')[0]}!</span>
                <button type="button" onClick={handleLogout} className="site-auth-link site-auth-link--logout">
                  Logout
                </button>
              </div>
            ) : (
              <div className="site-auth-links">
                <Link to="/login" className="site-auth-link">Login</Link>
                <Link to="/register" className="site-auth-link site-auth-link--signup">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className={`flowing-nav-overlay ${menuOpen ? 'open' : ''}`}>
        <div className="flowing-nav-backdrop" onClick={() => setMenuOpen(false)} />
        <div className="flowing-nav-panel">
          <FlowingMenu
            items={menuItems}
            speed={12}
            textColor="#ffffff"
            bgColor="#1a8a8a"
            marqueeBgColor="#ff8a80"
            marqueeTextColor="#ffffff"
            borderColor="rgba(255,255,255,0.2)"
          />
        </div>
      </div>
    </>
  );
}

export default Navbar;
