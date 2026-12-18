
import { useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import candidateNavigation from '../../../data/candidateNavigation';
import { jobs } from '../../../data/jobs';

import './Applications.css';

const initialApplications = [
  {
    id: 1,
    jobId: 1,
    appliedDate: 'Dec 15, 2026',
    status: 'Under Review',
  },
  {
    id: 2,
    jobId: 3,
    appliedDate: 'Dec 12, 2026',
    status: 'Shortlisted',
  },
  {
    id: 3,
    jobId: 4,
    appliedDate: 'Dec 10, 2026',
    status: 'Pending',
  },
  {
    id: 4,
    jobId: 5,
    appliedDate: 'Dec 08, 2026',
    status: 'Rejected',
  },
];

function Applications() {
  const [applications] = useState(initialApplications);
  const [activeFilter, setActiveFilter] = useState('All');

  // Connect each application with its corresponding job.
  const applicationList = applications
    .map((application) => {
      const job = jobs.find(
        (item) => item.id === application.jobId
      );

      return job ? { ...application, job } : null;
    })
    .filter(Boolean);

  // Filter applications by their current status.
  const filteredApplications =
    activeFilter === 'All'
      ? applicationList
      : applicationList.filter(
          (application) => application.status === activeFilter
        );

  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(' ', '-');
  };

  const statusFilters = [
    'All',
    'Pending',
    'Under Review',
    'Shortlisted',
    'Rejected',
    'Hired',
    'Withdrawn',
  ];

  const countByStatus = (status) => {
    if (status === 'All') return applicationList.length;

    return applicationList.filter(
      (application) => application.status === status
    ).length;
  };

  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div className="applications-page">
        <header className="applications-header">
          <div>
            <span className="dashboard-eyebrow">
              YOUR CAREER
            </span>
            <h1>My applications</h1>
            <p>
              Keep track of your applications and stay updated
              on your progress.
            </p>
          </div>

          <Link to="/jobs" className="applications-browse">
            Find more jobs
          </Link>
        </header>

        <section className="applications-overview">
          <div className="application-stat">
            <span>Total applications</span>
            <strong>{applicationList.length}</strong>
          </div>

          <div className="application-stat">
            <span>Under review</span>
            <strong>{countByStatus('Under Review')}</strong>
          </div>

          <div className="application-stat">
            <span>Shortlisted</span>
            <strong>{countByStatus('Shortlisted')}</strong>
          </div>

          <div className="application-stat">
            <span>Rejected</span>
            <strong>{countByStatus('Rejected')}</strong>
          </div>
        </section>

        <section className="applications-content">
          <div className="applications-section-header">
            <div>
              <h2>Application history</h2>
              <p>
                Review the current status of each application.
              </p>
            </div>
          </div>

          <div className="application-filters">
            {statusFilters.map((status) => (
              <button
                key={status}
                type="button"
                className={
                  activeFilter === status ? 'active' : ''
                }
                onClick={() => setActiveFilter(status)}
              >
                {status}
                <span>{countByStatus(status)}</span>
              </button>
            ))}
          </div>

          {filteredApplications.length > 0 ? (
            <div className="applications-list">
              {filteredApplications.map((application) => (
                <article
                  className="application-item"
                  key={application.id}
                >
                  <div className="application-company">
                    <span>
                      {application.job.company.charAt(0)}
                    </span>
                  </div>

                  <div className="application-job-info">
                    <h3>{application.job.title}</h3>
                    <p>{application.job.company}</p>
                    <span>
                      {application.job.location} · {application.job.type}
                    </span>
                  </div>

                  <div className="application-date">
                    <span>APPLIED ON</span>
                    <strong>{application.appliedDate}</strong>
                  </div>

                  <div className="application-status">
                    <span
                      className={`status-badge ${getStatusClass(
                        application.status
                      )}`}
                    >
                      {application.status}
                    </span>
                  </div>

                  <Link
                    to={`/jobs/${application.job.id}`}
                    className="application-view"
                  >
                    View job
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="applications-empty">
              <h3>No applications found</h3>
              <p>
                There are no applications in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
              >
                View all applications
              </button>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Applications;
