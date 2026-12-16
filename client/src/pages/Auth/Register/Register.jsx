
import { useState } from 'react';
import { Link } from 'react-router-dom';

import './Register.css';

function Register() {
  const [role, setRole] = useState('candidate');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    // Registration will be connected to the backend later.
    console.log({ ...formData, role });
  }

  return (
    <main className="register-page">
      <section className="register-panel">
        <div className="register-panel__intro">
          <p>CREATE YOUR ACCOUNT</p>
          <h1>Start your next chapter.</h1>
          <span>
            Join HireHub and discover new possibilities.
          </span>
        </div>

        <div className="register-role">
          <button
            type="button"
            className={role === 'candidate' ? 'active' : ''}
            onClick={() => setRole('candidate')}
          >
            I'm looking for a job
          </button>

          <button
            type="button"
            className={role === 'employer' ? 'active' : ''}
            onClick={() => setRole('employer')}
          >
            I'm hiring
          </button>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-form__row">
            <div>
              <label htmlFor="firstName">First name</label>
              <input
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First name"
                required
              />
            </div>

            <div>
              <label htmlFor="lastName">Last name</label>
              <input
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last name"
                required
              />
            </div>
          </div>

          {role === 'employer' && (
            <div>
              <label htmlFor="companyName">Company name</label>
              <input
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Your company name"
                required
              />
            </div>
          )}

          <div>
            <label htmlFor="registerEmail">Email address</label>
            <input
              id="registerEmail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="registerPassword">Password</label>
            <input
              id="registerPassword"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              minLength={8}
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              minLength={8}
              required
            />
          </div>

          <button type="submit" className="register-form__submit">
            Create account
          </button>

          <p className="register-form__login">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </section>

      <aside className="register-aside">
        <span>hirehub.</span>

        <div>
          <p>MAKE YOUR NEXT MOVE</p>
          <h2>
            The right opportunity can change everything.
          </h2>
          <p>
            Whether you're building your career or building
            your team, there's a place for you here.
          </p>
        </div>
      </aside>
    </main>
  );
}

export default Register;
