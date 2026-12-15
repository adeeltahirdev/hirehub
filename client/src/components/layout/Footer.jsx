
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <a href="/" className="footer__logo">
            hirehub<span>.</span>
          </a>

          <p>
            Connecting people with opportunities
            and helping careers move forward.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__column">
            <h3>Explore</h3>
            <a href="/jobs">Find jobs</a>
            <a href="/companies">Companies</a>
          </div>

          <div className="footer__column">
            <h3>For employers</h3>
            <a href="/register?role=employer">Post a job</a>
            <a href="/login">Employer sign in</a>
          </div>

          <div className="footer__column">
            <h3>HireHub</h3>
            <a href="/about">About us</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} HireHub. All rights reserved.</p>

        <p>Built for the next step in your career.</p>
      </div>
    </footer>
  );
}

export default Footer;
