
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo" onClick={closeMenu}>
        hirehub<span>.</span>
      </Link>

      <button
        className="navbar__toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="navbar-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}
        id="navbar-menu"
      >
        <nav className="navbar__links">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/jobs" onClick={closeMenu}>Find jobs</Link>
          <Link to="/companies" onClick={closeMenu}>Companies</Link>
        </nav>

        <div className="navbar__actions">
          <Link to="/login" className="navbar__signin" onClick={closeMenu}>
            Sign in
          </Link>

          <Link to="/register" className="navbar__signup" onClick={closeMenu}>
            Create account
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
