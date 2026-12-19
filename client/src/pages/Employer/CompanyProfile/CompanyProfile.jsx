
import { useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import employerNavigation from '../../../data/employerNavigation';
import './CompanyProfile.css';

function CompanyProfile() {
  const [approvalStatus, setApprovalStatus] = useState('Pending');
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    companyName: 'PixelCraft Studios',
    industry: 'Software & Technology',
    companySize: '11–50 employees',
    foundedYear: '2020',
    website: 'https://pixelcraft.example',
    email: 'careers@pixelcraft.example',
    phone: '+92 300 1234567',
    location: 'Lahore, Pakistan',
    description:
      'PixelCraft Studios is a digital product company focused on building thoughtful software experiences. We bring together designers, developers, and problem-solvers to create products that make a difference.',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage('');
  };

  const handleSave = (event) => {
    event.preventDefault();
    setMessage('Your company profile changes have been saved.');
  };

  const handleSubmitForReview = () => {
    setApprovalStatus('Pending');
    setMessage('Your company profile has been submitted for review.');
  };

  return (
    <DashboardLayout
      title="Employer Portal"
      navigation={employerNavigation}
    >
      <div className="company-profile-page">
        <div className="company-profile-header">
          <div>
            <p className="company-profile-eyebrow">COMPANY MANAGEMENT</p>
            <h1>Company Profile</h1>
            <p>
              Manage your company information and recruitment profile.
            </p>
          </div>
        </div>

        <section className={`approval-panel ${approvalStatus.toLowerCase()}`}>
          <div>
            <span className="approval-label">COMPANY APPROVAL STATUS</span>
            <h3>{approvalStatus}</h3>
            <p>
              {approvalStatus === 'Approved'
                ? 'Your company is approved to publish job openings.'
                : approvalStatus === 'Rejected'
                ? 'Your company needs updates before it can publish job openings.'
                : 'Your company profile is awaiting administrator review.'}
            </p>
          </div>

          <span className="approval-status-badge">{approvalStatus}</span>
        </section>

        <form onSubmit={handleSave} className="company-profile-form">
          <section className="company-form-section">
            <div className="company-section-heading">
              <div>
                <h2>Company overview</h2>
                <p>Basic information about your organization.</p>
              </div>
            </div>

            <div className="company-logo-area">
              <div className="company-logo-placeholder">P</div>
              <div>
                <h3>Company logo</h3>
                <p>Logo upload will be available when backend integration is added.</p>
              </div>
            </div>

            <div className="company-form-grid">
              <div className="company-form-group">
                <label htmlFor="companyName">Company name</label>
                <input
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="company-form-group">
                <label htmlFor="industry">Industry</label>
                <input
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="company-form-group">
                <label htmlFor="companySize">Company size</label>
                <select
                  id="companySize"
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleChange}
                >
                  <option>1–10 employees</option>
                  <option>11–50 employees</option>
                  <option>51–200 employees</option>
                  <option>201–500 employees</option>
                  <option>501–1,000 employees</option>
                  <option>1,000+ employees</option>
                </select>
              </div>

              <div className="company-form-group">
                <label htmlFor="foundedYear">Founded year</label>
                <input
                  id="foundedYear"
                  name="foundedYear"
                  type="number"
                  min="1800"
                  max="2026"
                  value={formData.foundedYear}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          <section className="company-form-section">
            <div className="company-section-heading">
              <div>
                <h2>Company description</h2>
                <p>Tell candidates what your company does and what makes it unique.</p>
              </div>
            </div>

            <div className="company-form-group">
              <label htmlFor="description">About your company</label>
              <textarea
                id="description"
                name="description"
                rows="6"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </section>

          <section className="company-form-section">
            <div className="company-section-heading">
              <div>
                <h2>Contact information</h2>
                <p>How candidates and administrators can reach your company.</p>
              </div>
            </div>

            <div className="company-form-grid">
              <div className="company-form-group">
                <label htmlFor="website">Company website</label>
                <input
                  id="website"
                  name="website"
                  type="url"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="company-form-group">
                <label htmlFor="email">Company email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="company-form-group">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="company-form-group">
                <label htmlFor="location">Company location</label>
                <input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          {message && (
            <div className="company-form-message" role="status">
              {message}
            </div>
          )}

          <div className="company-form-actions">
            <button type="submit" className="company-save-button">
              Save changes
            </button>

            <button
              type="button"
              className="company-submit-button"
              onClick={handleSubmitForReview}
              disabled={approvalStatus === 'Approved'}
            >
              Submit for review
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default CompanyProfile;
