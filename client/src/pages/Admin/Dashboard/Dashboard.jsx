
import { Link } from 'react-router-dom';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import adminNavigation from '../../../data/adminNavigation';
import './Dashboard.css';

function Dashboard() {
  const stats = [
    {
      label: 'Total Users',
      value: '2,845',
      change: '+12.5%',
      description: 'Compared to last month',
    },
    {
      label: 'Registered Employers',
      value: '386',
      change: '+8.2%',
      description: 'Compared to last month',
    },
    {
      label: 'Active Job Listings',
      value: '524',
      change: '+15.3%',
      description: 'Compared to last month',
    },
    {
      label: 'Pending Approvals',
      value: '18',
      change: 'Needs attention',
      description: 'Employers awaiting review',
    },
  ];

  const recentUsers = [
    {
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      role: 'Candidate',
      date: 'Dec 19, 2026',
    },
    {
      name: 'PixelCraft Studios',
      email: 'hr@pixelcraft.com',
      role: 'Employer',
      date: 'Dec 18, 2026',
    },
    {
      name: 'Daniel Smith',
      email: 'daniel@example.com',
      role: 'Candidate',
      date: 'Dec 18, 2026',
    },
    {
      name: 'Northstar Digital',
      email: 'careers@northstar.com',
      role: 'Employer',
      date: 'Dec 17, 2026',
    },
  ];

  const recentJobs = [
    {
      title: 'Frontend Developer',
      company: 'PixelCraft Studios',
      status: 'Active',
      date: 'Dec 19, 2026',
    },
    {
      title: 'UI/UX Designer',
      company: 'Northstar Digital',
      status: 'Pending Review',
      date: 'Dec 18, 2026',
    },
    {
      title: 'Backend Developer',
      company: 'Vertex Solutions',
      status: 'Active',
      date: 'Dec 17, 2026',
    },
    {
      title: 'Digital Marketing Specialist',
      company: 'Growth Avenue',
      status: 'Closed',
      date: 'Dec 16, 2026',
    },
  ];

  return (
    <DashboardLayout
      title="Admin Portal"
      navigation={adminNavigation}
    >
      <div className="admin-dashboard">
        <header className="admin-dashboard-header">
          <div>
            <p className="admin-eyebrow">PLATFORM MANAGEMENT</p>
            <h1>Admin Overview</h1>
            <p>Here's what's happening across HireHub today.</p>
          </div>

          <div className="admin-date">
            December 19, 2026
          </div>
        </header>

        <section className="admin-stats-grid">
          {stats.map((stat) => (
            <article className="admin-stat" key={stat.label}>
              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
              <div className="admin-stat-footer">
                <span>{stat.change}</span>
                <small>{stat.description}</small>
              </div>
            </article>
          ))}
        </section>

        <section className="admin-approval-banner">
          <div>
            <span>EMPLOYER VERIFICATION</span>
            <h2>18 employers are waiting for approval</h2>
            <p>
              Review company information and verify employers
              before granting access to recruitment features.
            </p>
          </div>

          <Link to="/admin/employers">
            Review applications
          </Link>
        </section>

        <div className="admin-dashboard-columns">
          <section className="admin-panel">
            <div className="admin-panel-header">
              <div>
                <h2>Recent registrations</h2>
                <p>Recently joined platform members.</p>
              </div>

              <Link to="/admin/users">View all</Link>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Joined</th>
                  </tr>
                </thead>

                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user.email}>
                      <td>
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </td>
                      <td>{user.role}</td>
                      <td>{user.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="admin-panel">
            <div className="admin-panel-header">
              <div>
                <h2>Recent job listings</h2>
                <p>Latest employer job activity.</p>
              </div>

              <Link to="/admin/jobs">View all</Link>
            </div>

            <div className="admin-job-list">
              {recentJobs.map((job) => (
                <article className="admin-job-item" key={job.title}>
                  <div>
                    <strong>{job.title}</strong>
                    <span>{job.company}</span>
                    <small>{job.date}</small>
                  </div>

                  <span
                    className={`admin-job-status ${job.status
                      .toLowerCase()
                      .replaceAll(' ', '-')}`}
                  >
                    {job.status}
                  </span>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="admin-activity-panel">
          <div className="admin-panel-header">
            <div>
              <h2>Platform activity</h2>
              <p>A snapshot of recent administrative activity.</p>
            </div>
          </div>

          <div className="admin-activity-list">
            <div className="admin-activity-item">
              <span className="admin-activity-dot" />
              <div>
                <strong>New employer registration</strong>
                <p>PixelCraft Studios submitted a company profile.</p>
                <small>Recently</small>
              </div>
            </div>

            <div className="admin-activity-item">
              <span className="admin-activity-dot" />
              <div>
                <strong>New job listing created</strong>
                <p>Northstar Digital submitted a UI/UX Designer listing.</p>
                <small>Recently</small>
              </div>
            </div>

            <div className="admin-activity-item">
              <span className="admin-activity-dot" />
              <div>
                <strong>New candidate registered</strong>
                <p>Sarah Johnson joined HireHub.</p>
                <small>Recently</small>
              </div>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
