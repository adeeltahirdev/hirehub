
import { useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import adminNavigation from '../../../data/adminNavigation';
import './Reports.css';

const reportData = {
  'Last 7 days': {
    registrations: [12, 18, 15, 24, 20, 29, 35],
    applications: [35, 42, 38, 55, 49, 63, 72],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    users: '153',
    jobs: '42',
    applicationsTotal: '354',
  },
  'Last 30 days': {
    registrations: [18, 25, 22, 35, 30, 42, 38, 50, 46, 58, 53, 65],
    applications: [40, 52, 47, 65, 60, 75, 70, 88, 82, 95, 90, 110],
    labels: ['1', '4', '7', '10', '13', '16', '19', '22', '25', '28', '29', '30'],
    users: '628',
    jobs: '186',
    applicationsTotal: '2,450',
  },
  'Last 90 days': {
    registrations: [35, 42, 50, 48, 65, 70, 82, 90, 105, 112, 125, 140],
    applications: [85, 95, 110, 105, 125, 140, 155, 170, 190, 205, 225, 250],
    labels: ['Week 1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    users: '1,842',
    jobs: '524',
    applicationsTotal: '7,320',
  },
};

function Reports() {
  const [period, setPeriod] = useState('Last 30 days');

  const currentData = reportData[period];

  const registrationTotal = currentData.registrations.reduce(
    (total, value) => total + value,
    0
  );

  const applicationTotal = currentData.applications.reduce(
    (total, value) => total + value,
    0
  );

  const maxRegistration = Math.max(...currentData.registrations);
  const maxApplication = Math.max(...currentData.applications);

  const jobStatuses = [
    { label: 'Active', count: 524, color: 'active' },
    { label: 'Pending', count: 48, color: 'pending' },
    { label: 'Closed', count: 186, color: 'closed' },
    { label: 'Rejected', count: 32, color: 'rejected' },
  ];

  const employerStatuses = [
    { label: 'Approved', count: 286, color: 'approved' },
    { label: 'Pending', count: 68, color: 'pending' },
    { label: 'Rejected', count: 32, color: 'rejected' },
  ];

  const applicationStatuses = [
    { label: 'Pending', count: 820, percentage: 34 },
    { label: 'Under Review', count: 650, percentage: 27 },
    { label: 'Shortlisted', count: 510, percentage: 21 },
    { label: 'Rejected', count: 350, percentage: 14 },
    { label: 'Hired', count: 120, percentage: 4 },
  ];

  return (
    <DashboardLayout
      title="Admin Portal"
      navigation={adminNavigation}
    >
      <div className="admin-reports-page">
        <header className="admin-reports-header">
          <div>
            <p className="admin-eyebrow">PLATFORM INSIGHTS</p>
            <h1>Reports & Analytics</h1>
            <p>Monitor platform performance and activity.</p>
          </div>

          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </header>

        <section className="admin-report-stats">
          <article>
            <span>New registrations</span>
            <strong>{currentData.users}</strong>
            <small>During selected period</small>
          </article>

          <article>
            <span>Job listings</span>
            <strong>{currentData.jobs}</strong>
            <small>During selected period</small>
          </article>

          <article>
            <span>Applications</span>
            <strong>{currentData.applicationsTotal}</strong>
            <small>During selected period</small>
          </article>

          <article>
            <span>Registration activity</span>
            <strong>{registrationTotal}</strong>
            <small>Sum of displayed chart values</small>
          </article>
        </section>

        <section className="admin-report-charts">
          <article className="admin-report-panel">
            <div className="admin-report-panel-heading">
              <div>
                <h2>User registrations</h2>
                <p>Registration activity over time</p>
              </div>
              <strong>{currentData.users}</strong>
            </div>

            <div className="admin-bar-chart">
              {currentData.registrations.map((value, index) => (
                <div className="admin-chart-column" key={index}>
                  <span>{value}</span>

                  <div className="admin-chart-track">
                    <div
                      className="admin-chart-bar registrations"
                      style={{
                        height: `${(value / maxRegistration) * 100}%`,
                      }}
                    />
                  </div>

                  <small>{currentData.labels[index]}</small>
                </div>
              ))}
            </div>
          </article>

          <article className="admin-report-panel">
            <div className="admin-report-panel-heading">
              <div>
                <h2>Job applications</h2>
                <p>Application activity over time</p>
              </div>
              <strong>{currentData.applicationsTotal}</strong>
            </div>

            <div className="admin-bar-chart">
              {currentData.applications.map((value, index) => (
                <div className="admin-chart-column" key={index}>
                  <span>{value}</span>

                  <div className="admin-chart-track">
                    <div
                      className="admin-chart-bar applications"
                      style={{
                        height: `${(value / maxApplication) * 100}%`,
                      }}
                    />
                  </div>

                  <small>{currentData.labels[index]}</small>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="admin-report-breakdowns">
          <article className="admin-report-panel">
            <div className="admin-report-panel-heading">
              <div>
                <h2>Job listing breakdown</h2>
                <p>Current listing statuses</p>
              </div>
            </div>

            <div className="admin-breakdown-list">
              {jobStatuses.map((item) => (
                <div className="admin-breakdown-item" key={item.label}>
                  <div>
                    <span className={`admin-breakdown-dot ${item.color}`} />
                    <span>{item.label}</span>
                  </div>

                  <strong>{item.count}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="admin-report-panel">
            <div className="admin-report-panel-heading">
              <div>
                <h2>Employer approvals</h2>
                <p>Company verification statuses</p>
              </div>
            </div>

            <div className="admin-breakdown-list">
              {employerStatuses.map((item) => (
                <div className="admin-breakdown-item" key={item.label}>
                  <div>
                    <span className={`admin-breakdown-dot ${item.color}`} />
                    <span>{item.label}</span>
                  </div>

                  <strong>{item.count}</strong>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="admin-report-panel admin-application-breakdown">
          <div className="admin-report-panel-heading">
            <div>
              <h2>Application status breakdown</h2>
              <p>How applications are progressing across HireHub</p>
            </div>
          </div>

          <div className="admin-application-list">
            {applicationStatuses.map((item) => (
              <div className="admin-application-item" key={item.label}>
                <div className="admin-application-label">
                  <span>{item.label}</span>
                  <strong>{item.count}</strong>
                </div>

                <div className="admin-application-track">
                  <div
                    className="admin-application-progress"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="admin-report-disclaimer">
          All figures on this page are illustrative sample data.
          Live reports will be connected to the database during backend integration.
        </p>
      </div>
    </DashboardLayout>
  );
}

export default Reports;
