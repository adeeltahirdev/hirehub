
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  function handleSubmit(e) {
    e.preventDefault();
    // Authentication will be connected later.
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-panel__intro">
          <p>WELCOME BACK</p>
          <h1>Good to see you again.</h1>
          <span>
            Sign in to continue your journey with HireHub.
          </span>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-form__field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="login-form__field">
            <div className="login-form__password-label">
              <label htmlFor="password">Password</label>

              <Link to="/forgot-password">
                Forgot password?
              </Link>
            </div>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <label className="login-form__remember">
            <input type="checkbox" />
            Remember me
          </label>

          <button type="submit">Sign in</button>

          <p className="login-form__register">
            Don't have an account?
            {' '}
            <Link to="/register">Create an account</Link>
          </p>
        </form>
      </section>

      <aside className="login-aside">
        <span>hirehub.</span>

        <div>
          <p>YOUR NEXT CHAPTER</p>
          <h2>Find work that moves you forward.</h2>
          <p>
            Discover opportunities, connect with companies,
            and take the next step in your career.
          </p>
        </div>
      </aside>
    </main>
  );
}

export default Login;
