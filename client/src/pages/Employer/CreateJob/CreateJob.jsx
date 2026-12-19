
import { useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import employerNavigation from '../../../data/employerNavigation';
import './CreateJob.css';

const initialFormData = {
  title: '',
  department: '',
  description: '',
  responsibilities: '',
  requirements: '',
  skills: '',
  employmentType: 'Full-time',
  workplaceType: 'On-site',
  experienceLevel: 'Entry Level',
  location: '',
  salaryMin: '',
  salaryMax: '',
  salaryPeriod: 'Monthly',
  applicationDeadline: '',
};

function CreateJob() {
  const [formData, setFormData] = useState(initialFormData);
  const [message, setMessage] = useState('');
  const [jobStatus, setJobStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setJobStatus('Published');
    setMessage('Your job posting has been published successfully.');
  };

  const handleSaveDraft = () => {
    setJobStatus('Draft');
    setMessage('Your job posting has been saved as a draft.');
  };

  return (
    <DashboardLayout
      title="Employer Portal"
      navigation={employerNavigation}
    >
      <div className="create-job-page">
        <div className="create-job-header">
          <div>
            <p className="create-job-eyebrow">HIRING MANAGEMENT</p>
            <h1>Create a job posting</h1>
            <p>
              Find the right people by creating a clear and detailed job listing.
            </p>
          </div>
        </div>

        <div className="create-job-notice">
          <strong>Before publishing:</strong> Make sure your job details are
          accurate. You can manage and update your posting later.
        </div>

        <form className="create-job-form" onSubmit={handleSubmit}>
          <section className="create-job-section">
            <div className="create-job-section-heading">
              <h2>Basic information</h2>
              <p>Start with the essential details of the position.</p>
            </div>

            <div className="create-job-fields">
              <div className="create-job-field full-width">
                <label htmlFor="title">Job title *</label>
                <input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Frontend Developer"
                  required
                />
              </div>

              <div className="create-job-field">
                <label htmlFor="department">Department</label>
                <input
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g. Engineering"
                />
              </div>

              <div className="create-job-field">
                <label htmlFor="employmentType">Employment type *</label>
                <select
                  id="employmentType"
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                  required
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                  <option>Temporary</option>
                </select>
              </div>

              <div className="create-job-field">
                <label htmlFor="workplaceType">Workplace type *</label>
                <select
                  id="workplaceType"
                  name="workplaceType"
                  value={formData.workplaceType}
                  onChange={handleChange}
                >
                  <option>On-site</option>
                  <option>Remote</option>
                  <option>Hybrid</option>
                </select>
              </div>

              <div className="create-job-field">
                <label htmlFor="experienceLevel">Experience level *</label>
                <select
                  id="experienceLevel"
                  name="experienceLevel"
                  value={formData.experienceLevel}
                  onChange={handleChange}
                >
                  <option>Entry Level</option>
                  <option>Junior</option>
                  <option>Mid Level</option>
                  <option>Senior</option>
                  <option>Lead</option>
                </select>
              </div>

              <div className="create-job-field full-width">
                <label htmlFor="location">Job location *</label>
                <input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Lahore, Pakistan or Remote"
                  required
                />
              </div>
            </div>
          </section>

          <section className="create-job-section">
            <div className="create-job-section-heading">
              <h2>Job description</h2>
              <p>Explain the role and what the successful candidate will do.</p>
            </div>

            <div className="create-job-fields">
              <div className="create-job-field full-width">
                <label htmlFor="description">Job description *</label>
                <textarea
                  id="description"
                  name="description"
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Introduce the role and explain why someone should apply..."
                  required
                />
              </div>

              <div className="create-job-field full-width">
                <label htmlFor="responsibilities">Responsibilities *</label>
                <textarea
                  id="responsibilities"
                  name="responsibilities"
                  rows="5"
                  value={formData.responsibilities}
                  onChange={handleChange}
                  placeholder="Describe the main responsibilities of this position..."
                  required
                />
              </div>

              <div className="create-job-field full-width">
                <label htmlFor="requirements">Requirements *</label>
                <textarea
                  id="requirements"
                  name="requirements"
                  rows="5"
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="List qualifications, experience, and other requirements..."
                  required
                />
              </div>

              <div className="create-job-field full-width">
                <label htmlFor="skills">Required skills</label>
                <input
                  id="skills"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="React, JavaScript, Node.js (separate with commas)"
                />
                <small>Separate each skill with a comma.</small>
              </div>
            </div>
          </section>

          <section className="create-job-section">
            <div className="create-job-section-heading">
              <h2>Compensation and deadline</h2>
              <p>Provide salary information and the last date to apply.</p>
            </div>

            <div className="create-job-fields">
              <div className="create-job-field">
                <label htmlFor="salaryMin">Minimum salary</label>
                <input
                  id="salaryMin"
                  name="salaryMin"
                  type="number"
                  min="0"
                  value={formData.salaryMin}
                  onChange={handleChange}
                  placeholder="e.g. 80000"
                />
              </div>

              <div className="create-job-field">
                <label htmlFor="salaryMax">Maximum salary</label>
                <input
                  id="salaryMax"
                  name="salaryMax"
                  type="number"
                  min="0"
                  value={formData.salaryMax}
                  onChange={handleChange}
                  placeholder="e.g. 120000"
                />
              </div>

              <div className="create-job-field">
                <label htmlFor="salaryPeriod">Salary period</label>
                <select
                  id="salaryPeriod"
                  name="salaryPeriod"
                  value={formData.salaryPeriod}
                  onChange={handleChange}
                >
                  <option>Monthly</option>
                  <option>Yearly</option>
                  <option>Hourly</option>
                  <option>Project-based</option>
                </select>
              </div>

              <div className="create-job-field">
                <label htmlFor="applicationDeadline">Application deadline *</label>
                <input
                  id="applicationDeadline"
                  name="applicationDeadline"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.applicationDeadline}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </section>

          {message && (
            <div className="create-job-message" role="status">
              {message}
            </div>
          )}

          {jobStatus && (
            <p className="create-job-status">
              Current simulated status: <strong>{jobStatus}</strong>
            </p>
          )}

          <div className="create-job-actions">
            <button
              type="button"
              className="create-job-draft-button"
              onClick={handleSaveDraft}
            >
              Save as draft
            </button>

            <button type="submit" className="create-job-publish-button">
              Publish job
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default CreateJob;
