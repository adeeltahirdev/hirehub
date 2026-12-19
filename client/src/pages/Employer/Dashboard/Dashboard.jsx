
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import employerNavigation from '../../../data/employerNavigation';

import './Dashboard.css';

const hiringStats = [
  {
    label: 'Total job postings',
    value: 12,
    note: 'Across all listings',
  },
  {
    label: 'Active jobs',
    value: 5,
    note: 'Currently accepting applications',
  },
  {
    label: 'Total applications',
    value: 86,
    note: 'Received from candidates',
  },
  {
    label: 'Shortlisted candidates',
    value: 14,
    note: 'Ready for the next stage',
  },
];

const recentJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    applications: 24,
    status: 'Active',
    posted: 'Dec 16, 2026',
  },
  {
    id: 2,
    title: 'Backend Developer',
    applications: 18,
    status: 'Active',
    posted: 'Dec 14, 2026',
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    applications: 12,
    status: 'Pending',
    posted: 'Dec 12, 2026',
  },
  {
    id: 4,
    title: 'Digital Marketing Specialist',
    applications: 32,
    status: 'Closed',
    posted: 'Dec 08, 2026',
  },
];

const recentApplicants = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'Frontend Developer',
    date: 'Dec 17, 2026',
    status: 'New',
    initials: 'SJ',
  },
  {
    id: 2,
    name: 'Daniel Smith',
    position: 'Backend Developer',
    date: 'Dec 16, 2026',
    status: 'Under Review',
    initials: 'DS',
  },
  {
    id: 3,
    name: 'Emily Carter',
    position: 'UI/UX Designer',
    date: 'Dec 15, 2026',
    status: 'Shortlisted',
    initials: 'EC',
  },
];

function EmployerDashboard() {
  // Mock company approval status.
  // We'll connect this to the backend later.
  const approvalStatus = 'Approved';

  return (
    <DashboardLayout
      title="Employer"
      navigation={employerNavigation}
    >
      <div className="employer-dashboard">
        <header className="employer-dashboard-header">
          <div>
            <span className="dashboard-eyebrow">
              EMPLOYER WORKSPACE
            </span>
            <h1>Welcome back, Alex</h1>
            <p>
              Here's an overview of your company's hiring activity.
            </p>
          </div>

          <div className="employer-header-actions">
            <span className={`approval-badge ${approvalStatus.toLowerCase()}`}>
              <span />
              Company {approvalStatus}
            </span>
          </div>
        </header>

        {approvalStatus !== 'Approved' && (
          <div className={`employer-approval-notice ${approvalStatus.toLowerCase()}`}>
            <div>
              <h3>
                {approvalStatus === 'Pending'
                  ? 'Your company is awaiting approval'
                  : 'Your company approval was not granted'}
              </h3>

              <p>
                {approvalStatus === 'Pending'
                  ? 'Our team is reviewing your company information. Recruitment features will become available after approval.'
                  : 'Please review your company information and contact our support team for assistance.'}
              </p>
            </div>
          </div>
        )}

        <section className="employer-stats">
          {hiringStats.map((stat) => (
            <article className="employer-stat-card" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
              <p>{stat.note}</p>
            </article>
          ))}
        </section>

        <section className="employer-dashboard-section">
          <div className="employer-section-header">
            <div>
              <h2>Recent job postings</h2>
              <p>Monitor your company's job listings.</p>
            </div>

            <a href="/employer/jobs">Manage jobs</a>
          </div>

          <div className="employer-jobs-table-wrapper">
            <table className="employer-jobs-table">
              <thead>
                <tr>
                  <th>Job title</th>
                  <th>Applications</th>
                  <th>Posted date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentJobs.map((job) => (
                  <tr key={job.id}>
                    <td>{job.title}</td>
                    <td>{job.applications}</td>
                    <td>{job.posted}</td>
                    <td>
                      <span className={`job-status ${job.status.toLowerCase()}`}>
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="employer-dashboard-section">
          <div className="employer-section-header">
            <div>
              <h2>Recent applicants</h2>
              <p>Stay up to date with candidates applying to your jobs.</p>
            </div>

            <a href="/employer/applicants">View applicants</a>
          </div>

          <div className="employer-applicants-list">
            {recentApplicants.map((applicant) => (
              <article className="employer-applicant" key={applicant.id}>
                <div className="applicant-avatar">
                  {applicant.initials}
                </div>

                <div className="applicant-info">
                  <h3>{applicant.name}</h3>
                  <p>{applicant.position}</p>
                </div>

                <span className="applicant-date">
                  {applicant.date}
                </span>

                <span className={`applicant-status ${applicant.status.toLowerCase().replaceAll(' ', '-')}`}>
                  {applicant.status}
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default EmployerDashboard;
