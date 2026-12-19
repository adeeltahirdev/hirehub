
import { useMemo, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import adminNavigation from '../../../data/adminNavigation';
import './JobModeration.css';

const initialJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'PixelCraft Studios',
    location: 'Lahore, Pakistan',
    type: 'Full-time',
    workplace: 'Hybrid',
    salary: 'PKR 80k – 120k',
    submitted: 'Dec 19, 2026',
    status: 'Pending',
    description:
      'We are looking for a frontend developer with strong React and JavaScript skills.',
    requirements: 'React, JavaScript, CSS, REST APIs',
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    company: 'Northstar Digital',
    location: 'Remote',
    type: 'Contract',
    workplace: 'Remote',
    salary: 'PKR 70k – 100k',
    submitted: 'Dec 18, 2026',
    status: 'Active',
    description:
      'Design intuitive user experiences and modern interfaces for digital products.',
    requirements: 'Figma, Wireframing, Prototyping',
  },
  {
    id: 3,
    title: 'Backend Developer',
    company: 'Vertex Solutions',
    location: 'Islamabad, Pakistan',
    type: 'Full-time',
    workplace: 'On-site',
    salary: 'PKR 100k – 150k',
    submitted: 'Dec 17, 2026',
    status: 'Active',
    description:
      'Build and maintain scalable backend services and REST APIs.',
    requirements: 'Node.js, Express, MongoDB',
  },
  {
    id: 4,
    title: 'Digital Marketing Specialist',
    company: 'Growth Avenue',
    location: 'Karachi, Pakistan',
    type: 'Full-time',
    workplace: 'On-site',
    salary: 'PKR 60k – 90k',
    submitted: 'Dec 16, 2026',
    status: 'Rejected',
    description:
      'Manage digital marketing campaigns and improve online brand visibility.',
    requirements: 'SEO, Analytics, Digital Marketing',
    rejectionReason: 'The listing contains insufficient job information.',
  },
  {
    id: 5,
    title: 'React Developer',
    company: 'Code District',
    location: 'Remote',
    type: 'Part-time',
    workplace: 'Remote',
    salary: 'PKR 50k – 80k',
    submitted: 'Dec 15, 2026',
    status: 'Closed',
    description:
      'Develop reusable React components and maintain frontend applications.',
    requirements: 'React, JavaScript, Git',
  },
  {
    id: 6,
    title: 'Product Designer',
    company: 'Studio Eleven',
    location: 'Lahore, Pakistan',
    type: 'Contract',
    workplace: 'Hybrid',
    salary: 'PKR 90k – 130k',
    submitted: 'Dec 14, 2026',
    status: 'Pending',
    description:
      'Collaborate with product teams to create thoughtful digital experiences.',
    requirements: 'Figma, UI Design, User Research',
  },
];

function JobModeration() {
  const [jobs, setJobs] = useState(initialJobs);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [message, setMessage] = useState('');

  const filters = ['All', 'Pending', 'Active', 'Rejected', 'Closed'];

  const stats = {
    total: jobs.length,
    pending: jobs.filter((job) => job.status === 'Pending').length,
    active: jobs.filter((job) => job.status === 'Active').length,
    rejected: jobs.filter((job) => job.status === 'Rejected').length,
    closed: jobs.filter((job) => job.status === 'Closed').length,
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesFilter =
        activeFilter === 'All' || job.status === activeFilter;

      const searchValue = search.toLowerCase();

      const matchesSearch =
        job.title.toLowerCase().includes(searchValue) ||
        job.company.toLowerCase().includes(searchValue);

      return matchesFilter && matchesSearch;
    });
  }, [jobs, activeFilter, search]);

  const updateJobStatus = (id, status, reason = '') => {
    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job.id === id
          ? {
              ...job,
              status,
              rejectionReason: status === 'Rejected' ? reason : '',
            }
          : job
      )
    );

    setSelectedJob((previousJob) =>
      previousJob?.id === id
        ? {
            ...previousJob,
            status,
            rejectionReason: status === 'Rejected' ? reason : '',
          }
        : previousJob
    );

    setMessage(`Job listing has been ${status.toLowerCase()}.`);
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      setMessage('Please provide a reason for rejecting this listing.');
      return;
    }

    updateJobStatus(
      selectedJob.id,
      'Rejected',
      rejectionReason.trim()
    );

    setShowRejectForm(false);
    setRejectionReason('');
  };

  const handleDelete = (job) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently remove "${job.title}"?`
    );

    if (!confirmed) return;

    setJobs((previousJobs) =>
      previousJobs.filter((item) => item.id !== job.id)
    );

    setSelectedJob(null);
    setMessage('Job listing has been removed.');
  };

  const openJobDetails = (job) => {
    setSelectedJob(job);
    setShowRejectForm(false);
    setRejectionReason('');
    setMessage('');
  };

  return (
    <DashboardLayout
      title="Admin Portal"
      navigation={adminNavigation}
    >
      <div className="job-moderation-page">
        <header className="job-moderation-header">
          <div>
            <p className="admin-eyebrow">PLATFORM MANAGEMENT</p>
            <h1>Job Moderation</h1>
            <p>Review and manage job listings published on HireHub.</p>
          </div>
        </header>

        {message && (
          <div className="job-moderation-message" role="status">
            {message}
          </div>
        )}

        <section className="job-moderation-stats">
          <article>
            <span>Total listings</span>
            <strong>{stats.total}</strong>
          </article>

          <article>
            <span>Pending review</span>
            <strong>{stats.pending}</strong>
          </article>

          <article>
            <span>Active listings</span>
            <strong>{stats.active}</strong>
          </article>

          <article>
            <span>Rejected</span>
            <strong>{stats.rejected}</strong>
          </article>

          <article>
            <span>Closed</span>
            <strong>{stats.closed}</strong>
          </article>
        </section>

        <section className="job-moderation-content">
          <div className="job-moderation-toolbar">
            <div className="job-moderation-filters">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? 'active' : ''}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <input
              type="search"
              placeholder="Search jobs or companies..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="job-moderation-table-wrapper">
            <table className="job-moderation-table">
              <thead>
                <tr>
                  <th>Job title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <strong>{job.title}</strong>
                      <span>{job.type}</span>
                    </td>

                    <td>{job.company}</td>
                    <td>{job.location}</td>
                    <td>{job.submitted}</td>

                    <td>
                      <span
                        className={`job-moderation-status ${job.status.toLowerCase()}`}
                      >
                        {job.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="job-moderation-view"
                        onClick={() => openJobDetails(job)}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredJobs.length === 0 && (
              <div className="job-moderation-empty">
                <h3>No job listings found</h3>
                <p>Try another search term or filter.</p>
              </div>
            )}
          </div>
        </section>

        {selectedJob && (
          <div
            className="job-moderation-overlay"
            onClick={() => setSelectedJob(null)}
          >
            <div
              className="job-moderation-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="job-moderation-modal-header">
                <div>
                  <p>JOB LISTING REVIEW</p>
                  <h2>{selectedJob.title}</h2>
                  <span>{selectedJob.company}</span>
                </div>

                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setSelectedJob(null)}
                >
                  ×
                </button>
              </div>

              <div className="job-moderation-details">
                <div>
                  <span>Location</span>
                  <strong>{selectedJob.location}</strong>
                </div>

                <div>
                  <span>Employment type</span>
                  <strong>{selectedJob.type}</strong>
                </div>

                <div>
                  <span>Workplace</span>
                  <strong>{selectedJob.workplace}</strong>
                </div>

                <div>
                  <span>Salary</span>
                  <strong>{selectedJob.salary}</strong>
                </div>

                <div>
                  <span>Submitted</span>
                  <strong>{selectedJob.submitted}</strong>
                </div>

                <div>
                  <span>Status</span>
                  <strong>{selectedJob.status}</strong>
                </div>
              </div>

              <div className="job-moderation-description">
                <h3>Job description</h3>
                <p>{selectedJob.description}</p>
              </div>

              <div className="job-moderation-description">
                <h3>Requirements</h3>
                <p>{selectedJob.requirements}</p>
              </div>

              {selectedJob.rejectionReason && (
                <div className="job-moderation-reason">
                  <strong>Rejection reason</strong>
                  <p>{selectedJob.rejectionReason}</p>
                </div>
              )}

              {selectedJob.status === 'Pending' && !showRejectForm && (
                <div className="job-moderation-actions">
                  <button
                    type="button"
                    className="moderation-reject"
                    onClick={() => setShowRejectForm(true)}
                  >
                    Reject listing
                  </button>

                  <button
                    type="button"
                    className="moderation-approve"
                    onClick={() =>
                      updateJobStatus(selectedJob.id, 'Active')
                    }
                  >
                    Approve listing
                  </button>
                </div>
              )}

              {selectedJob.status === 'Active' && (
                <div className="job-moderation-actions">
                  <button
                    type="button"
                    className="moderation-reject"
                    onClick={() =>
                      updateJobStatus(selectedJob.id, 'Closed')
                    }
                  >
                    Close listing
                  </button>
                </div>
              )}

              {selectedJob.status === 'Closed' && (
                <div className="job-moderation-actions">
                  <button
                    type="button"
                    className="moderation-approve"
                    onClick={() =>
                      updateJobStatus(selectedJob.id, 'Active')
                    }
                  >
                    Reopen listing
                  </button>
                </div>
              )}

              {showRejectForm && (
                <div className="job-moderation-rejection-form">
                  <label htmlFor="moderationReason">
                    Reason for rejection
                  </label>

                  <textarea
                    id="moderationReason"
                    rows="3"
                    value={rejectionReason}
                    onChange={(event) =>
                      setRejectionReason(event.target.value)
                    }
                    placeholder="Explain why this listing is being rejected..."
                  />

                  <div className="job-moderation-actions">
                    <button
                      type="button"
                      className="moderation-cancel"
                      onClick={() => setShowRejectForm(false)}
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      className="moderation-reject"
                      onClick={handleReject}
                    >
                      Confirm rejection
                    </button>
                  </div>
                </div>
              )}

              <div className="job-moderation-delete">
                <button
                  type="button"
                  onClick={() => handleDelete(selectedJob)}
                >
                  Delete listing permanently
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default JobModeration;
