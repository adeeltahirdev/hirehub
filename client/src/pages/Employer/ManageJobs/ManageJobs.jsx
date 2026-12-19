
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import employerNavigation from '../../../data/employerNavigation';
import './ManageJobs.css';

const initialJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    department: 'Engineering',
    location: 'Lahore, Pakistan',
    type: 'Full-time',
    workplace: 'On-site',
    posted: 'Dec 15, 2026',
    applications: 24,
    status: 'Active',
  },
  {
    id: 2,
    title: 'Backend Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    workplace: 'Remote',
    posted: 'Dec 12, 2026',
    applications: 18,
    status: 'Active',
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Lahore, Pakistan',
    type: 'Contract',
    workplace: 'Hybrid',
    posted: 'Dec 10, 2026',
    applications: 12,
    status: 'Draft',
  },
  {
    id: 4,
    title: 'Digital Marketing Specialist',
    department: 'Marketing',
    location: 'Karachi, Pakistan',
    type: 'Full-time',
    workplace: 'On-site',
    posted: 'Dec 05, 2026',
    applications: 32,
    status: 'Closed',
  },
  {
    id: 5,
    title: 'React Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Part-time',
    workplace: 'Remote',
    posted: 'Dec 02, 2026',
    applications: 0,
    status: 'Draft',
  },
];

function ManageJobs() {
  const [jobs, setJobs] = useState(initialJobs);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.department.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        activeFilter === 'All' || job.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, searchTerm, activeFilter]);

  const counts = {
    total: jobs.length,
    active: jobs.filter((job) => job.status === 'Active').length,
    draft: jobs.filter((job) => job.status === 'Draft').length,
    closed: jobs.filter((job) => job.status === 'Closed').length,
  };

  const updateJobStatus = (jobId, newStatus) => {
    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job.id === jobId ? { ...job, status: newStatus } : job
      )
    );
  };

  const deleteJob = (jobId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this job posting?'
    );

    if (!confirmed) return;

    setJobs((previousJobs) =>
      previousJobs.filter((job) => job.id !== jobId)
    );
  };

  return (
    <DashboardLayout
      title="Employer Portal"
      navigation={employerNavigation}
    >
      <div className="manage-jobs-page">
        <div className="manage-jobs-header">
          <div>
            <p className="manage-jobs-eyebrow">HIRING MANAGEMENT</p>
            <h1>Manage Jobs</h1>
            <p>Track and manage all your company's job postings.</p>
          </div>

          <Link to="/employer/jobs/create" className="manage-create-button">
            + Create a job
          </Link>
        </div>

        <div className="manage-job-stats">
          <div className="manage-stat">
            <span>Total jobs</span>
            <strong>{counts.total}</strong>
          </div>

          <div className="manage-stat">
            <span>Active jobs</span>
            <strong>{counts.active}</strong>
          </div>

          <div className="manage-stat">
            <span>Draft jobs</span>
            <strong>{counts.draft}</strong>
          </div>

          <div className="manage-stat">
            <span>Closed jobs</span>
            <strong>{counts.closed}</strong>
          </div>
        </div>

        <section className="manage-jobs-content">
          <div className="manage-jobs-toolbar">
            <div>
              <h2>Your job postings</h2>
              <p>Review and manage your published and unpublished jobs.</p>
            </div>

            <input
              type="search"
              placeholder="Search by job title or department..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="manage-job-filters">
            {['All', 'Active', 'Draft', 'Closed'].map((status) => (
              <button
                key={status}
                type="button"
                className={activeFilter === status ? 'selected' : ''}
                onClick={() => setActiveFilter(status)}
              >
                {status}
                {status === 'All' && ` (${counts.total})`}
              </button>
            ))}
          </div>

          {filteredJobs.length > 0 ? (
            <div className="manage-jobs-table-wrapper">
              <table className="manage-jobs-table">
                <thead>
                  <tr>
                    <th>Job title</th>
                    <th>Location</th>
                    <th>Posted</th>
                    <th>Applications</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.id}>
                      <td>
                        <div className="manage-job-title">
                          <strong>{job.title}</strong>
                          <span>{job.department} · {job.type}</span>
                        </div>
                      </td>

                      <td>
                        <div className="manage-job-location">
                          <strong>{job.location}</strong>
                          <span>{job.workplace}</span>
                        </div>
                      </td>

                      <td>{job.posted}</td>

                      <td>{job.applications}</td>

                      <td>
                        <span className={`manage-job-status ${job.status.toLowerCase()}`}>
                          {job.status}
                        </span>
                      </td>

                      <td>
                        <div className="manage-job-actions">
                          <Link
                            to={`/jobs/${job.id}`}
                            className="manage-view-action"
                          >
                            View
                          </Link>

                          {job.status === 'Active' && (
                            <button
                              type="button"
                              onClick={() => updateJobStatus(job.id, 'Closed')}
                            >
                              Close
                            </button>
                          )}

                          {job.status === 'Closed' && (
                            <button
                              type="button"
                              onClick={() => updateJobStatus(job.id, 'Active')}
                            >
                              Reopen
                            </button>
                          )}

                          {job.status === 'Draft' && (
                            <button
                              type="button"
                              onClick={() => updateJobStatus(job.id, 'Active')}
                            >
                              Publish
                            </button>
                          )}

                          <button
                            type="button"
                            className="manage-delete-action"
                            onClick={() => deleteJob(job.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="manage-jobs-empty">
              <h3>No jobs found</h3>
              <p>Try changing your search or selecting another status.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('All');
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="manage-jobs-footer">
            Showing {filteredJobs.length} of {jobs.length} job postings
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default ManageJobs;
