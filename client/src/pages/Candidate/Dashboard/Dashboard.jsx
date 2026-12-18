
import { Link } from 'react-router-dom';

import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import candidateNavigation from '../../../data/candidateNavigation';

import './Dashboard.css';

const applicationStats = [
  { label: 'Total Applications', value: 12, icon: '▤' },
  { label: 'Under Review', value: 5, icon: '◷' },
  { label: 'Shortlisted', value: 3, icon: '✓' },
  { label: 'Interviews', value: 2, icon: '◇' },
];

const recentApplications = [
  {
    id: 1,
    company: 'PixelCraft Studios',
    initial: 'P',
    position: 'Frontend Developer',
    date: 'Dec 16, 2026',
    status: 'Under Review',
  },
  {
    id: 2,
    company: 'Vertex Solutions',
    initial: 'V',
    position: 'Backend Developer',
    date: 'Dec 14, 2026',
    status: 'Shortlisted',
  },
  {
    id: 3,
    company: 'Northstar Digital',
    initial: 'N',
    position: 'UI/UX Designer',
    date: 'Dec 12, 2026',
    status: 'Pending',
  },
];

const recommendedJobs = [
  {
    id: 1,
    title: 'React Developer',
    company: 'Code District',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    id: 2,
    title: 'Junior Node.js Developer',
    company: 'Vertex Solutions',
    location: 'Islamabad',
    type: 'Full-time',
  },
];

function Dashboard() {
  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div className="candidate-dashboard">

        {/* Welcome header */}
        <header className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">
              CANDIDATE WORKSPACE
            </span>

            <h1>Welcome back, Alex.</h1>

            <p>
              Here's an overview of your job search activity.
            </p>
          </div>

          <Link to="/jobs" className="dashboard-primary-button">
            Explore jobs <span>→</span>
          </Link>
        </header>

        {/* Profile completion */}
        <section className="profile-completion">
          <div className="completion-info">
            <div>
              <span className="section-eyebrow">
                YOUR PROFILE
              </span>
              <h2>Complete your profile</h2>
              <p>
                A complete profile helps employers understand
                your experience and skills.
              </p>
            </div>

            <strong>75%</strong>
          </div>

          <div className="completion-track">
            <div className="completion-progress"></div>
          </div>

          <Link to="/candidate/profile">
            Complete your profile →
          </Link>
        </section>

        {/* Application statistics */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">
                YOUR ACTIVITY
              </span>
              <h2>Application overview</h2>
            </div>
          </div>

          <div className="application-stats">
            {applicationStats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <span className="stat-icon">{stat.icon}</span>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent applications */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">
                KEEP TRACK
              </span>
              <h2>Recent applications</h2>
            </div>

            <Link to="/candidate/applications">
              View all →
            </Link>
          </div>

          <div className="applications-table">
            <div className="application-table-header">
              <span>POSITION</span>
              <span>DATE APPLIED</span>
              <span>STATUS</span>
            </div>

            {recentApplications.map((application) => (
              <div
                className="application-row"
                key={application.id}
              >
                <div className="application-company">
                  <div className="company-avatar">
                    {application.initial}
                  </div>

                  <div>
                    <strong>{application.position}</strong>
                    <span>{application.company}</span>
                  </div>
                </div>

                <span className="application-date">
                  {application.date}
                </span>

                <span
                  className={`application-status ${application.status
                    .toLowerCase()
                    .replace(' ', '-')}`}
                >
                  {application.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended jobs */}
        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">
                HANDPICKED OPPORTUNITIES
              </span>
              <h2>Jobs worth exploring</h2>
            </div>

            <Link to="/jobs">Browse all jobs →</Link>
          </div>

          <div className="recommended-jobs">
            {recommendedJobs.map((job) => (
              <article className="recommended-job" key={job.id}>
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.company}</p>
                  <span>{job.location} · {job.type}</span>
                </div>

                <Link to={`/jobs/${job.id}`}>
                  View job →
                </Link>
              </article>
            ))}
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
