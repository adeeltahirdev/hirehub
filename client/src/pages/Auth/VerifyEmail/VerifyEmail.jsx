
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './VerifyEmail.css';

function VerifyEmail() {
  const [verified, setVerified] = useState(false);

  // Simulate resending the verification email
  const handleResend = () => {
    alert('Verification email resend simulated.');
  };

  return (
    <main className="verify-page">
      <section className="verify-container">
        <div className="verify-content">
          <span className="verify-label">HIREHUB / ACCOUNT SECURITY</span>

          {verified ? (
            <>
              <div className="verify-icon">✓</div>
              <h1>Email verified!</h1>
              <p>
                Your email address has been verified successfully.
                You can now continue to your account.
              </p>
              <Link to="/login" className="verify-button">
                Continue to sign in
              </Link>
            </>
          ) : (
            <>
              <div className="verify-icon">✉</div>
              <h1>Check your inbox.</h1>
              <p>
                We've sent a verification link to your email address.
                Open the email and follow the instructions to verify
                your account.
              </p>

              <button
                className="verify-button"
                onClick={handleResend}
              >
                Resend verification email
              </button>

              <p className="verify-note">
                Didn't receive an email? Check your spam folder.
              </p>

              <button
                className="verify-demo"
                onClick={() => setVerified(true)}
              >
                Simulate successful verification
              </button>
            </>
          )}

          <div className="verify-footer">
            <Link to="/login">Back to sign in</Link>
          </div>
        </div>

        <aside className="verify-aside">
          <span>YOUR NEXT CHAPTER</span>
          <h2>Good things begin with a confirmed connection.</h2>
          <p>
            One small step brings you closer to the right opportunity.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default VerifyEmail;
