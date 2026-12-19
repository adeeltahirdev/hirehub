
import { useMemo, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import adminNavigation from '../../../data/adminNavigation';
import './EmployerApprovals.css';

const initialEmployers = [
  {
    id: 1,
    name: 'PixelCraft Studios',
    email: 'hr@pixelcraft.com',
    industry: 'Software & Technology',
    location: 'Lahore, Pakistan',
    website: 'www.pixelcraft.com',
    size: '50–100 employees',
    submitted: 'Dec 19, 2026',
    status: 'Pending',
    description:
      'A digital product studio building web and mobile solutions for businesses.',
  },
  {
    id: 2,
    name: 'Northstar Digital',
    email: 'careers@northstar.com',
    industry: 'Design & Creative',
    location: 'Islamabad, Pakistan',
    website: 'www.northstar.com',
    size: '20–50 employees',
    submitted: 'Dec 18, 2026',
    status: 'Pending',
    description:
      'A creative agency focused on digital experiences, branding, and product design.',
  },
  {
    id: 3,
    name: 'Vertex Solutions',
    email: 'jobs@vertex.com',
    industry: 'Software & Technology',
    location: 'Karachi, Pakistan',
    website: 'www.vertex.com',
    size: '100–250 employees',
    submitted: 'Dec 17, 2026',
    status: 'Approved',
    description:
      'An IT services company providing software engineering and consulting.',
  },
  {
    id: 4,
    name: 'Growth Avenue',
    email: 'team@growthavenue.com',
    industry: 'Marketing & Advertising',
    location: 'Lahore, Pakistan',
    website: 'www.growthavenue.com',
    size: '10–20 employees',
    submitted: 'Dec 16, 2026',
    status: 'Rejected',
    description:
      'A marketing agency specializing in digital campaigns and brand strategy.',
  },
  {
    id: 5,
    name: 'Code District',
    email: 'hello@codedistrict.com',
    industry: 'Software & Technology',
    location: 'Remote',
    website: 'www.codedistrict.com',
    size: '50–100 employees',
    submitted: 'Dec 15, 2026',
    status: 'Pending',
    description:
      'A software development company working with international clients.',
  },
];

function EmployerApprovals() {
  const [employers, setEmployers] = useState(initialEmployers);
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedEmployer, setSelectedEmployer] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [message, setMessage] = useState('');

  const filters = ['All', 'Pending', 'Approved', 'Rejected'];

  const stats = {
    total: employers.length,
    pending: employers.filter((item) => item.status === 'Pending').length,
    approved: employers.filter((item) => item.status === 'Approved').length,
    rejected: employers.filter((item) => item.status === 'Rejected').length,
  };

  const filteredEmployers = useMemo(() => {
    return employers.filter((employer) => {
      const matchesFilter =
        activeFilter === 'All' || employer.status === activeFilter;

      const matchesSearch =
        employer.name.toLowerCase().includes(search.toLowerCase()) ||
        employer.email.toLowerCase().includes(search.toLowerCase()) ||
        employer.industry.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [employers, activeFilter, search]);

  const handleApprove = (id) => {
    setEmployers((previous) =>
      previous.map((employer) =>
        employer.id === id
          ? { ...employer, status: 'Approved' }
          : employer
      )
    );

    setSelectedEmployer(null);
    setMessage('Employer application approved successfully.');
  };

  const handleReject = (id) => {
    if (!rejectionReason.trim()) {
      setMessage('Please provide a reason for rejection.');
      return;
    }

    setEmployers((previous) =>
      previous.map((employer) =>
        employer.id === id
          ? {
              ...employer,
              status: 'Rejected',
              rejectionReason: rejectionReason.trim(),
            }
          : employer
      )
    );

    setSelectedEmployer(null);
    setShowRejectForm(false);
    setRejectionReason('');
    setMessage('Employer application rejected.');
  };

  const openDetails = (employer) => {
    setSelectedEmployer(employer);
    setShowRejectForm(false);
    setRejectionReason('');
    setMessage('');
  };

  return (
    <DashboardLayout
      title="Admin Portal"
      navigation={adminNavigation}
    >
      <div className="employer-approvals-page">
        <header className="employer-approvals-header">
          <div>
            <p className="admin-eyebrow">PLATFORM MANAGEMENT</p>
            <h1>Employer Approvals</h1>
            <p>
              Review and manage companies requesting access to HireHub.
            </p>
          </div>
        </header>

        {message && (
          <div className="approval-message" role="status">
            {message}
          </div>
        )}

        <section className="approval-stats">
          <article>
            <span>Total applications</span>
            <strong>{stats.total}</strong>
          </article>

          <article>
            <span>Pending review</span>
            <strong>{stats.pending}</strong>
          </article>

          <article>
            <span>Approved</span>
            <strong>{stats.approved}</strong>
          </article>

          <article>
            <span>Rejected</span>
            <strong>{stats.rejected}</strong>
          </article>
        </section>

        <section className="approval-content">
          <div className="approval-toolbar">
            <div className="approval-filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={activeFilter === filter ? 'active' : ''}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  {filter === 'Pending' && (
                    <span>{stats.pending}</span>
                  )}
                </button>
              ))}
            </div>

            <input
              type="search"
              placeholder="Search companies..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="approval-table-wrapper">
            <table className="approval-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Industry</th>
                  <th>Location</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployers.map((employer) => (
                  <tr key={employer.id}>
                    <td>
                      <strong>{employer.name}</strong>
                      <span>{employer.email}</span>
                    </td>

                    <td>{employer.industry}</td>
                    <td>{employer.location}</td>
                    <td>{employer.submitted}</td>

                    <td>
                      <span
                        className={`approval-status ${employer.status.toLowerCase()}`}
                      >
                        {employer.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="approval-view-button"
                        onClick={() => openDetails(employer)}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredEmployers.length === 0 && (
              <div className="approval-empty-state">
                <h3>No applications found</h3>
                <p>Try changing your search or selected filter.</p>
              </div>
            )}
          </div>
        </section>

        {selectedEmployer && (
          <div
            className="approval-modal-overlay"
            onClick={() => setSelectedEmployer(null)}
          >
            <div
              className="approval-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="approval-modal-header">
                <div>
                  <p>EMPLOYER APPLICATION</p>
                  <h2>{selectedEmployer.name}</h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedEmployer(null)}
                  aria-label="Close details"
                >
                  ×
                </button>
              </div>

              <div className="approval-company-details">
                <div>
                  <span>Email</span>
                  <strong>{selectedEmployer.email}</strong>
                </div>

                <div>
                  <span>Industry</span>
                  <strong>{selectedEmployer.industry}</strong>
                </div>

                <div>
                  <span>Location</span>
                  <strong>{selectedEmployer.location}</strong>
                </div>

                <div>
                  <span>Company size</span>
                  <strong>{selectedEmployer.size}</strong>
                </div>

                <div>
                  <span>Website</span>
                  <strong>{selectedEmployer.website}</strong>
                </div>

                <div>
                  <span>Submitted</span>
                  <strong>{selectedEmployer.submitted}</strong>
                </div>
              </div>

              <div className="approval-company-description">
                <span>Company description</span>
                <p>{selectedEmployer.description}</p>
              </div>

              {selectedEmployer.rejectionReason && (
                <div className="approval-company-description">
                  <span>Rejection reason</span>
                  <p>{selectedEmployer.rejectionReason}</p>
                </div>
              )}

              {selectedEmployer.status === 'Pending' && !showRejectForm && (
                <div className="approval-modal-actions">
                  <button
                    type="button"
                    className="approval-reject-button"
                    onClick={() => setShowRejectForm(true)}
                  >
                    Reject application
                  </button>

                  <button
                    type="button"
                    className="approval-approve-button"
                    onClick={() => handleApprove(selectedEmployer.id)}
                  >
                    Approve employer
                  </button>
                </div>
              )}

              {showRejectForm && (
                <div className="approval-rejection-form">
                  <label htmlFor="rejectionReason">
                    Reason for rejection
                  </label>

                  <textarea
                    id="rejectionReason"
                    rows="3"
                    placeholder="Explain why this application is being rejected..."
                    value={rejectionReason}
                    onChange={(event) =>
                      setRejectionReason(event.target.value)
                    }
                  />

                  <div className="approval-modal-actions">
                    <button
                      type="button"
                      className="approval-cancel-button"
                      onClick={() => setShowRejectForm(false)}
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      className="approval-reject-button"
                      onClick={() => handleReject(selectedEmployer.id)}
                    >
                      Confirm rejection
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default EmployerApprovals;
