
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './ForgotPassword.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate sending a password reset email
    setSubmitted(true);
  };

  return (
    <main className="forgot-page">
      <section className="forgot-container">
        <div className="forgot-content">
          <Link to="/login" className="forgot-back">
            ← Back to sign in
          </Link>

          <span className="forgot-label">ACCOUNT RECOVERY</span>

          <h1>Forgot your password?</h1>

          <p>
            Don't worry. Enter the email address associated
            with your account and we'll help you get back in.
          </p>

          {submitted ? (
            <div className="forgot-success">
              <h3>Check your inbox</h3>
              <p>
                If an account exists with {email}, you will
                receive instructions to reset your password.
              </p>
              <button onClick={() => setSubmitted(false)}>
                Try another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                Send reset instructions
              </button>
            </form>
          )}

          <div className="forgot-footer">
            Remember your password? <Link to="/login">Sign in</Link>
          </div>
        </div>

        <aside className="forgot-aside">
          <span>HIREHUB / ACCOUNT SUPPORT</span>
          <h2>A fresh start is only a few steps away.</h2>
          <p>
            Your next opportunity is waiting. Let's get you
            back to finding it.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default ForgotPassword;
