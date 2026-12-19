
import { useMemo, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import employerNavigation from '../../../data/employerNavigation';
import './Applicants.css';

const initialApplicants = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    jobTitle: 'Frontend Developer',
    experience: '3 years',
    appliedDate: 'Dec 17, 2026',
    status: 'New',
    skills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
    education: 'BS Computer Science',
    location: 'Lahore, Pakistan',
    summary: 'Frontend developer passionate about building accessible and responsive web applications.',
  },
  {
    id: 2,
    name: 'Daniel Smith',
    email: 'daniel.smith@example.com',
    jobTitle: 'Backend Developer',
    experience: '4 years',
    appliedDate: 'Dec 16, 2026',
    status: 'Under Review',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
    education: 'BS Software Engineering',
    location: 'Islamabad, Pakistan',
    summary: 'Backend developer experienced in building scalable APIs and database-driven applications.',
  },
  {
    id: 3,
    name: 'Emily Carter',
    email: 'emily.carter@example.com',
    jobTitle: 'UI/UX Designer',
    experience: '2 years',
    appliedDate: 'Dec 15, 2026',
    status: 'Shortlisted',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'UI Design'],
    education: 'Bachelor of Design',
    location: 'Karachi, Pakistan',
    summary: 'Product designer focused on creating intuitive digital experiences through research and design.',
  },
  {
    id: 4,
    name: 'Michael Brown',
    email: 'michael.brown@example.com',
    jobTitle: 'Frontend Developer',
    experience: '1 year',
    appliedDate: 'Dec 14, 2026',
    status: 'Rejected',
    skills: ['HTML', 'CSS', 'JavaScript'],
    education: 'BS Computer Science',
    location: 'Lahore, Pakistan',
    summary: 'Junior developer interested in frontend development and modern web technologies.',
  },
  {
    id: 5,
    name: 'Olivia Wilson',
    email: 'olivia.wilson@example.com',
    jobTitle: 'Backend Developer',
    experience: '5 years',
    appliedDate: 'Dec 13, 2026',
    status: 'Hired',
    skills: ['Python', 'Node.js', 'PostgreSQL', 'Docker'],
    education: 'MS Computer Science',
    location: 'Remote',
    summary: 'Software engineer with experience designing backend systems and maintaining production services.',
  },
  {
    id: 6,
    name: 'James Anderson',
    email: 'james.anderson@example.com',
    jobTitle: 'Frontend Developer',
    experience: '2 years',
    appliedDate: 'Dec 12, 2026',
    status: 'New',
    skills: ['React', 'Tailwind CSS', 'JavaScript'],
    education: 'BS Information Technology',
    location: 'Faisalabad, Pakistan',
    summary: 'Frontend developer who enjoys turning designs into polished user interfaces.',
  },
];

const filters = [
  'All',
  'New',
  'Under Review',
  'Shortlisted',
  'Rejected',
  'Hired',
];

function Applicants() {
  const [applicants, setApplicants] = useState(initialApplicants);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        applicant.name.toLowerCase().includes(search) ||
        applicant.jobTitle.toLowerCase().includes(search) ||
        applicant.email.toLowerCase().includes(search);

      const matchesStatus =
        activeFilter === 'All' || applicant.status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applicants, searchTerm, activeFilter]);

  const counts = {
    total: applicants.length,
    new: applicants.filter((applicant) => applicant.status === 'New').length,
    shortlisted: applicants.filter(
      (applicant) => applicant.status === 'Shortlisted'
    ).length,
    hired: applicants.filter((applicant) => applicant.status === 'Hired').length,
  };

  const updateStatus = (applicantId, newStatus) => {
    setApplicants((previousApplicants) =>
      previousApplicants.map((applicant) =>
        applicant.id === applicantId
          ? { ...applicant, status: newStatus }
          : applicant
      )
    );

    setSelectedApplicant((previousApplicant) =>
      previousApplicant?.id === applicantId
        ? { ...previousApplicant, status: newStatus }
        : previousApplicant
    );
  };

  return (
    <DashboardLayout
      title="Employer Portal"
      navigation={employerNavigation}
    >
      <div className="applicants-page">
        <div className="applicants-header">
          <div>
            <p className="applicants-eyebrow">HIRING MANAGEMENT</p>
            <h1>Applicants</h1>
            <p>Review candidates and manage your hiring pipeline.</p>
          </div>
        </div>

        <div className="applicant-stats">
          <div className="applicant-stat">
            <span>Total applications</span>
            <strong>{counts.total}</strong>
          </div>

          <div className="applicant-stat">
            <span>New applications</span>
            <strong>{counts.new}</strong>
          </div>

          <div className="applicant-stat">
            <span>Shortlisted</span>
            <strong>{counts.shortlisted}</strong>
          </div>

          <div className="applicant-stat">
            <span>Hired</span>
            <strong>{counts.hired}</strong>
          </div>
        </div>

        <section className="applicants-content">
          <div className="applicants-toolbar">
            <div>
              <h2>All applications</h2>
              <p>Review and update the status of your candidates.</p>
            </div>

            <input
              type="search"
              placeholder="Search name, email, or job title..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="applicant-filters">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? 'selected' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {filteredApplicants.length > 0 ? (
            <div className="applicants-table-wrapper">
              <table className="applicants-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Applied for</th>
                    <th>Experience</th>
                    <th>Applied date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplicants.map((applicant) => (
                    <tr key={applicant.id}>
                      <td>
                        <div className="applicant-identity">
                          <div className="applicant-avatar">
                            {applicant.name.charAt(0)}
                          </div>
                          <div>
                            <strong>{applicant.name}</strong>
                            <span>{applicant.email}</span>
                          </div>
                        </div>
                      </td>

                      <td>{applicant.jobTitle}</td>
                      <td>{applicant.experience}</td>
                      <td>{applicant.appliedDate}</td>

                      <td>
                        <span
                          className={`applicant-status ${applicant.status
                            .toLowerCase()
                            .replaceAll(' ', '-')}`}
                        >
                          {applicant.status}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className="applicant-view-button"
                          onClick={() => setSelectedApplicant(applicant)}
                        >
                          View details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="applicants-empty">
              <h3>No applicants found</h3>
              <p>Try another search term or application status.</p>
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

          <div className="applicants-footer">
            Showing {filteredApplicants.length} of {applicants.length} applications
          </div>
        </section>

        {selectedApplicant && (
          <div
            className="applicant-modal-overlay"
            onClick={() => setSelectedApplicant(null)}
          >
            <section
              className="applicant-details-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="applicant-details-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="applicant-details-header">
                <div>
                  <p className="applicants-eyebrow">CANDIDATE PROFILE</p>
                  <h2 id="applicant-details-title">
                    {selectedApplicant.name}
                  </h2>
                </div>

                <button
                  type="button"
                  className="applicant-close-button"
                  onClick={() => setSelectedApplicant(null)}
                  aria-label="Close details"
                >
                  ×
                </button>
              </div>

              <div className="applicant-details-body">
                <div className="applicant-detail-item">
                  <span>Email</span>
                  <strong>{selectedApplicant.email}</strong>
                </div>

                <div className="applicant-detail-item">
                  <span>Applied for</span>
                  <strong>{selectedApplicant.jobTitle}</strong>
                </div>

                <div className="applicant-detail-item">
                  <span>Experience</span>
                  <strong>{selectedApplicant.experience}</strong>
                </div>

                <div className="applicant-detail-item">
                  <span>Education</span>
                  <strong>{selectedApplicant.education}</strong>
                </div>

                <div className="applicant-detail-item">
                  <span>Location</span>
                  <strong>{selectedApplicant.location}</strong>
                </div>

                <div className="applicant-detail-item">
                  <span>Application date</span>
                  <strong>{selectedApplicant.appliedDate}</strong>
                </div>

                <div className="applicant-detail-item full-width">
                  <span>Professional summary</span>
                  <p>{selectedApplicant.summary}</p>
                </div>

                <div className="applicant-detail-item full-width">
                  <span>Skills</span>
                  <div className="applicant-skills">
                    {selectedApplicant.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="applicant-details-actions">
                <p>Update application status</p>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(selectedApplicant.id, 'Under Review')
                    }
                  >
                    Review
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(selectedApplicant.id, 'Shortlisted')
                    }
                  >
                    Shortlist
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateStatus(selectedApplicant.id, 'Hired')
                    }
                  >
                    Hire
                  </button>

                  <button
                    type="button"
                    className="applicant-reject-button"
                    onClick={() =>
                      updateStatus(selectedApplicant.id, 'Rejected')
                    }
                  >
                    Reject
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Applicants;
