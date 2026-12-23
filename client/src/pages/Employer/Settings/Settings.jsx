
import { useState } from 'react';
import { useTheme } from '../../../context/ThemeContext.jsx';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import employerNavigation from '../../../data/employerNavigation';
import './Settings.css';

function Settings() {
  const [account, setAccount] = useState({
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex.morgan@pixelcraft.example',
    phone: '+92 300 1234567',
  });

  const [password, setPassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [preferences, setPreferences] = useState({
    newApplications: true,
    applicationUpdates: true,
    companyUpdates: true,
    jobReminders: false,
    marketingEmails: false,
  });

  const {theme, setTheme} = useTheme();
  const [message, setMessage] = useState('');

  const handleAccountChange = (event) => {
    const { name, value } = event.target;

    setAccount((previousAccount) => ({
      ...previousAccount,
      [name]: value,
    }));

    setMessage('');
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPassword((previousPassword) => ({
      ...previousPassword,
      [name]: value,
    }));

    setMessage('');
  };

  const handlePreferenceChange = (event) => {
    const { name, checked } = event.target;

    setPreferences((previousPreferences) => ({
      ...previousPreferences,
      [name]: checked,
    }));

    setMessage('');
  };

  const handleAccountSave = (event) => {
    event.preventDefault();
    setMessage('Your account information has been saved.');
  };

  const handlePasswordSave = (event) => {
    event.preventDefault();

    if (password.newPassword.length < 8) {
      setMessage('Your new password must contain at least 8 characters.');
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      setMessage('Your new passwords do not match.');
      return;
    }

    setPassword({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });

    setMessage('Your password has been updated successfully.');
  };

  const handlePreferencesSave = () => {
    setMessage('Your notification preferences have been saved.');
  };

  const handleThemeChange = (event) => {
    setTheme(event.target.value);
    setMessage('Your theme preference has been updated.');
  };

  const handleDeactivate = () => {
    const confirmed = window.confirm(
      'Are you sure you want to deactivate your employer account?'
    );

    if (confirmed) {
      setMessage(
        'Account deactivation is a simulated action. Backend integration is required.'
      );
    }
  };

  return (
    <DashboardLayout
      title="Employer Portal"
      navigation={employerNavigation}
    >
      <div className="employer-settings-page">
        <div className="employer-settings-header">
          <div>
            <p className="employer-settings-eyebrow">ACCOUNT MANAGEMENT</p>
            <h1>Settings</h1>
            <p>Manage your employer account, preferences, and security.</p>
          </div>
        </div>

        {message && (
          <div className="employer-settings-message" role="status">
            {message}
          </div>
        )}

        <section className="employer-settings-section">
          <div className="employer-settings-section-heading">
            <h2>Account information</h2>
            <p>Update your personal contact information.</p>
          </div>

          <form onSubmit={handleAccountSave}>
            <div className="employer-settings-grid">
              <div className="employer-settings-field">
                <label htmlFor="firstName">First name</label>
                <input
                  id="firstName"
                  name="firstName"
                  value={account.firstName}
                  onChange={handleAccountChange}
                  required
                />
              </div>

              <div className="employer-settings-field">
                <label htmlFor="lastName">Last name</label>
                <input
                  id="lastName"
                  name="lastName"
                  value={account.lastName}
                  onChange={handleAccountChange}
                  required
                />
              </div>

              <div className="employer-settings-field">
                <label htmlFor="accountEmail">Email address</label>
                <input
                  id="accountEmail"
                  name="email"
                  type="email"
                  value={account.email}
                  onChange={handleAccountChange}
                  required
                />
              </div>

              <div className="employer-settings-field">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={account.phone}
                  onChange={handleAccountChange}
                />
              </div>
            </div>

            <button type="submit" className="employer-settings-save">
              Save account information
            </button>
          </form>
        </section>

        <section className="employer-settings-section">
          <div className="employer-settings-section-heading">
            <h2>Password and security</h2>
            <p>Keep your employer account secure.</p>
          </div>

          <form onSubmit={handlePasswordSave}>
            <div className="employer-settings-grid">
              <div className="employer-settings-field full-width">
                <label htmlFor="currentPassword">Current password</label>
                <input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  value={password.currentPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <div className="employer-settings-field">
                <label htmlFor="newPassword">New password</label>
                <input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  minLength="8"
                  value={password.newPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>

              <div className="employer-settings-field">
                <label htmlFor="confirmPassword">Confirm new password</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  minLength="8"
                  value={password.confirmPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="employer-settings-save">
              Update password
            </button>
          </form>
        </section>

        <section className="employer-settings-section">
          <div className="employer-settings-section-heading">
            <h2>Email notifications</h2>
            <p>Choose which updates you want to receive.</p>
          </div>

          <div className="employer-preference-list">
            {[
              {
                name: 'newApplications',
                label: 'New applications',
                description: 'Receive an email when someone applies to your jobs.',
              },
              {
                name: 'applicationUpdates',
                label: 'Application updates',
                description: 'Get updates when application statuses change.',
              },
              {
                name: 'companyUpdates',
                label: 'Company updates',
                description: 'Receive updates about company approval and verification.',
              },
              {
                name: 'jobReminders',
                label: 'Job reminders',
                description: 'Receive reminders about upcoming job deadlines.',
              },
              {
                name: 'marketingEmails',
                label: 'Product announcements',
                description: 'Receive product news and occasional announcements.',
              },
            ].map((preference) => (
              <label
                className="employer-preference-item"
                key={preference.name}
              >
                <div>
                  <strong>{preference.label}</strong>
                  <span>{preference.description}</span>
                </div>

                <input
                  type="checkbox"
                  name={preference.name}
                  checked={preferences[preference.name]}
                  onChange={handlePreferenceChange}
                />
              </label>
            ))}
          </div>

          <button
            type="button"
            className="employer-settings-save"
            onClick={handlePreferencesSave}
          >
            Save notification preferences
          </button>
        </section>

        <section className="employer-settings-section">
          <div className="employer-settings-section-heading">
            <h2>Appearance</h2>
            <p>Choose how HireHub looks when you use it.</p>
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
        </section>

        <section className="employer-danger-section">
          <div>
            <h2>Deactivate account</h2>
            <p>
              Deactivating your account may restrict access to employer
              features and job management.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDeactivate}
          >
            Deactivate account
          </button>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Settings;
