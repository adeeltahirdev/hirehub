
import { useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import candidateNavigation from '../../../data/candidateNavigation';

import './Profile.css';

function Profile() {
  const [profile, setProfile] = useState({
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex@example.com',
    phone: '',
    location: 'Lahore, Pakistan',
    headline: 'Frontend Developer',
    summary: '',
    education: '',
    experience: '',
    skills: 'React, JavaScript, CSS, HTML',
    linkedin: '',
    github: '',
    portfolio: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Updated profile:', profile);
    alert('Profile changes saved successfully!');
  };

  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div className="candidate-profile">

        <header className="profile-page-header">
          <div>
            <span className="section-eyebrow">YOUR ACCOUNT</span>
            <h1>My Profile</h1>
            <p>Manage your professional information and introduce yourself to employers.</p>
          </div>

          <Link to="/candidate/dashboard" className="profile-back-link">
            ← Dashboard
          </Link>
        </header>

        <div className="profile-overview">
          <div className="profile-avatar">AM</div>

          <div className="profile-overview-info">
            <h2>{profile.firstName} {profile.lastName}</h2>
            <p>{profile.headline || 'Add your professional headline'}</p>
            <span>{profile.location || 'Add your location'}</span>
          </div>

          <div className="profile-completion-label">
            <strong>75%</strong>
            <span>Profile complete</span>
          </div>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>

          {/* Personal information */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>01 / PERSONAL DETAILS</span>
                <h2>Personal information</h2>
                <p>Basic information employers should know about you.</p>
              </div>
            </div>

            <div className="profile-form-grid">
              <div className="profile-field">
                <label htmlFor="firstName">First name</label>
                <input
                  id="firstName"
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="lastName">Last name</label>
                <input
                  id="lastName"
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+92 300 1234567"
                  value={profile.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="location">Location</label>
                <input
                  id="location"
                  name="location"
                  placeholder="City, Country"
                  value={profile.location}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="headline">Professional headline</label>
                <input
                  id="headline"
                  name="headline"
                  placeholder="e.g. Frontend Developer"
                  value={profile.headline}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* Professional summary */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>02 / ABOUT YOU</span>
                <h2>Professional summary</h2>
                <p>Tell employers about your background and career goals.</p>
              </div>
            </div>

            <div className="profile-field">
              <label htmlFor="summary">About me</label>
              <textarea
                id="summary"
                name="summary"
                rows="5"
                placeholder="Write a short professional introduction..."
                value={profile.summary}
                onChange={handleChange}
              />
            </div>
          </section>

          {/* Education */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>03 / EDUCATION</span>
                <h2>Education</h2>
                <p>Share your academic background.</p>
              </div>
            </div>

            <div className="profile-field">
              <label htmlFor="education">Education details</label>
              <textarea
                id="education"
                name="education"
                rows="3"
                placeholder="Degree, institution, graduation year..."
                value={profile.education}
                onChange={handleChange}
              />
            </div>
          </section>

          {/* Experience */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>04 / EXPERIENCE</span>
                <h2>Work experience</h2>
                <p>Highlight your previous roles and responsibilities.</p>
              </div>
            </div>

            <div className="profile-field">
              <label htmlFor="experience">Experience details</label>
              <textarea
                id="experience"
                name="experience"
                rows="4"
                placeholder="Job title, company, duration, responsibilities..."
                value={profile.experience}
                onChange={handleChange}
              />
            </div>
          </section>

          {/* Skills and links */}
          <section className="profile-section">
            <div className="profile-section-heading">
              <div>
                <span>05 / YOUR EXPERTISE</span>
                <h2>Skills and professional links</h2>
                <p>Help employers discover your expertise and work.</p>
              </div>
            </div>

            <div className="profile-field">
              <label htmlFor="skills">Skills</label>
              <textarea
                id="skills"
                name="skills"
                rows="3"
                placeholder="React, JavaScript, Node.js..."
                value={profile.skills}
                onChange={handleChange}
              />
              <small>Separate skills with commas for now.</small>
            </div>

            <div className="profile-form-grid profile-links-grid">
              <div className="profile-field">
                <label htmlFor="linkedin">LinkedIn URL</label>
                <input
                  id="linkedin"
                  name="linkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/..."
                  value={profile.linkedin}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="github">GitHub URL</label>
                <input
                  id="github"
                  name="github"
                  type="url"
                  placeholder="https://github.com/..."
                  value={profile.github}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="portfolio">Portfolio URL</label>
                <input
                  id="portfolio"
                  name="portfolio"
                  type="url"
                  placeholder="https://yourportfolio.com"
                  value={profile.portfolio}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          <div className="profile-form-actions">
            <button type="submit">Save changes</button>
          </div>

        </form>
      </div>
    </DashboardLayout>
  );
}

export default Profile;
