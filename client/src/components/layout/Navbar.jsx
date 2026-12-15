
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="navbar__logo">
        hirehub<span>.</span>
      </a>

      <nav className="navbar__links">
        <a href="/jobs">Find jobs</a>
        <a href="/companies">Companies</a>
      </nav>

      <div className="navbar__actions">
        <a href="/login" className="navbar__signin">
          Sign in
        </a>

        <a href="/register" className="navbar__signup">
          Create account
        </a>
      </div>
    </header>
  );
}

export default Navbar;
