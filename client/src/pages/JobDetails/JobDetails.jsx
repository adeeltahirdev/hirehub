import { useParams, Link } from 'react-router-dom';
import { jobs } from '../../data/jobs';

import './JobDetails.css';

function JobDetails() {
  const { id } = useParams();

  const job = jobs.find((job) => job.id === Number(id));

  if (!job) {
    return (
      <main className="job-details">
        <h1>Job not found</h1>
        <Link to="/jobs">Back to jobs</Link>
      </main>
    );
  }

  return (
    <main className="job-details">
      <div className="job-details__container">

        <Link to="/jobs" className="job-details__back">
          ← Back to jobs
        </Link>

        <section className="job-details__header">
          <div className="job-details__company">
            <span className="job-details__company-initial">
              {job.company.charAt(0)}
            </span>

            <div>
              <h3>{job.company}</h3>
              <p>{job.location}</p>
            </div>
          </div>

          <span className="job-details__type">{job.type}</span>

          <h1>{job.title}</h1>

          <div className="job-details__meta">
            <span>{job.location}</span>
            <span>{job.workplace}</span>
            <span>{job.salary}</span>
          </div>
        </section>

        <div className="job-details__content">
          <section className="job-details__main">
            <div className="job-details__section">
              <h2>About the role</h2>
              <p>{job.description}</p>
            </div>

            <div className="job-details__section">
              <h2>Responsibilities</h2>
              <ul>
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="job-details__section">
              <h2>Requirements</h2>
              <ul>
                {job.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="job-details__section">
              <h2>Skills</h2>
              <div className="job-details__skills">
                {job.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </section>

          <aside className="job-details__sidebar">
            <h2>About the company</h2>
            <p>{job.companyDescription}</p>

            <div className="job-details__salary">
              <span>Salary range</span>
              <strong>{job.salary}</strong>
            </div>

            <button className="job-details__apply">
              Apply now
            </button>
          </aside>
        </div>

      </div>
    </main>
  );
}

export default JobDetails;
