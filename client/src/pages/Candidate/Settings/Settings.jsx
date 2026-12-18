
import { useState } from 'react';

import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import candidateNavigation from '../../../data/candidateNavigation';

import './Settings.css';

function Settings() {
  const [account, setAccount] = useState({
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
  });

  const [password, setPassword] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    applicationUpdates: true,
    jobRecommendations: true,
    marketingUpdates: false,
  });

  const [theme, setTheme] = useState('Light');
  const [message, setMessage] = useState('');

  const handleAccountChange = (event) => {
    const { name, value } = event.target;

    setAccount((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPassword((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePreferenceChange = (event) => {
    const { name, checked } = event.target;

    setPreferences((previous) => ({
      ...previous,
      [name]: checked,
    }));
  };

  const handleAccountSubmit = (event) => {
    event.preventDefault();
    setMessage('Account preferences saved successfully.');
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (password.new.length < 8) {
      setMessage('Your new password must contain at least 8 characters.');
      return;
    }

    if (password.new !== password.confirm) {
      setMessage('Your new passwords do not match.');
      return;
    }

    setPassword({
      current: '',
      new: '',
      confirm: '',
    });

    setMessage('Password updated successfully.');
  };

  const handlePreferencesSubmit = (event) => {
    event.preventDefault();
    setMessage('Notification preferences saved successfully.');
  };

  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div className="candidate-settings">
        <header className="settings-header">
          <div>
            <span className="dashboard-eyebrow">
              PERSONALISE YOUR EXPERIENCE
            </span>
            <h1>Settings</h1>
            <p>
              Manage your account, security, and preferences.
            </p>
          </div>
        </header>

        {message && (
          <div className="settings-message" role="status">
            <span>{message}</span>
            <button
              type="button"
              onClick={() => setMessage('')}
            >
              ×
            </button>
          </div>
        )}

        <section className="settings-section">
          <div className="settings-section-heading">
            <div>
              <h2>Account information</h2>
              <p>Manage your basic account details.</p>
            </div>
          </div>

          <form onSubmit={handleAccountSubmit}>
            <div className="settings-form-grid">
              <div className="settings-field">
                <label htmlFor="account-name">Full name</label>
                <input
                  id="account-name"
                  type="text"
                  name="name"
                  value={account.name}
                  onChange={handleAccountChange}
                  required
                />
              </div>

              <div className="settings-field">
                <label htmlFor="account-email">Email address</label>
                <input
                  id="account-email"
                  type="email"
                  name="email"
                  value={account.email}
                  onChange={handleAccountChange}
                  required
                />
              </div>
            </div>

            <div className="settings-form-footer">
              <button type="submit" className="settings-save">
                Save changes
              </button>
            </div>
          </form>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <div>
              <h2>Password and security</h2>
              <p>Keep your account secure with a strong password.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit}>
            <div className="settings-password-fields">
              <div className="settings-field">
                <label htmlFor="current-password">
                  Current password
                </label>
                <input
                  id="current-password"
                  type="password"
                  name="current"
                  value={password.current}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <div className="settings-field">
                <label htmlFor="new-password">New password</label>
                <input
                  id="new-password"
                  type="password"
                  name="new"
                  value={password.new}
                  onChange={handlePasswordChange}
                  minLength={8}
                  required
                />
              </div>

              <div className="settings-field">
                <label htmlFor="confirm-password">
                  Confirm new password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  name="confirm"
                  value={password.confirm}
                  onChange={handlePasswordChange}
                  minLength={8}
                  required
                />
              </div>
            </div>

            <div className="settings-form-footer">
              <button type="submit" className="settings-save">
                Update password
              </button>
            </div>
          </form>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <div>
              <h2>Notification preferences</h2>
              <p>Choose which updates you would like to receive.</p>
            </div>
          </div>

          <form onSubmit={handlePreferencesSubmit}>
            <div className="settings-preferences">
              <label className="settings-preference">
                <div>
                  <strong>Email notifications</strong>
                  <span>Receive important updates through email.</span>
                </div>
                <input
                  type="checkbox"
                  name="emailNotifications"
                  checked={preferences.emailNotifications}
                  onChange={handlePreferenceChange}
                />
              </label>

              <label className="settings-preference">
                <div>
                  <strong>Application updates</strong>
                  <span>Get notified when employers update your applications.</span>
                </div>
                <input
                  type="checkbox"
                  name="applicationUpdates"
                  checked={preferences.applicationUpdates}
                  onChange={handlePreferenceChange}
                />
              </label>

              <label className="settings-preference">
                <div>
                  <strong>Job recommendations</strong>
                  <span>Receive updates about relevant job opportunities.</span>
                </div>
                <input
                  type="checkbox"
                  name="jobRecommendations"
                  checked={preferences.jobRecommendations}
                  onChange={handlePreferenceChange}
                />
              </label>

              <label className="settings-preference">
                <div>
                  <strong>Marketing updates</strong>
                  <span>Receive HireHub news and announcements.</span>
                </div>
                <input
                  type="checkbox"
                  name="marketingUpdates"
                  checked={preferences.marketingUpdates}
                  onChange={handlePreferenceChange}
                />
              </label>
            </div>

            <div className="settings-form-footer">
              <button type="submit" className="settings-save">
                Save preferences
              </button>
            </div>
          </form>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <div>
              <h2>Appearance</h2>
              <p>Choose how HireHub looks on your device.</p>
            </div>
          </div>

          <div className="settings-theme-options">
            {['Light', 'Dark', 'System'].map((option) => (
              <button
                type="button"
                key={option}
                className={theme === option ? 'selected' : ''}
                onClick={() => setTheme(option)}
              >
                <span className={`theme-preview ${option.toLowerCase()}`}>
                  <span />
                  <span />
                </span>
                <strong>{option}</strong>
                <span className="theme-check">
                  {theme === option ? '✓' : ''}
                </span>
              </button>
            ))}
          </div>

          <p className="settings-theme-note">
            Theme selection is currently a preview preference.
            Global theme support will be added during final refinement.
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Settings;
