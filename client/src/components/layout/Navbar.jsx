
import './Navbar.css';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo">
        hirehub<span>.</span>
      </Link>

      <nav className="navbar__links">
        <Link to='/'>Home</Link>
        <Link to="/jobs">Find jobs</Link>
        <Link to="/companies">Companies</Link>
      </nav>

      <div className="navbar__actions">
        <Link to="/login" className="navbar__signin">
          Sign in
        </Link>

        <Link to="/register" className="navbar__signup">
          Create account
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
