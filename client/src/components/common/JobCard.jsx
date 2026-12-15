
import './JobCard.css';

function JobCard({ job }) {
  return (
    <article className="job-card">
      <div className="job-card__header">
        <div className="job-card__company">
          <span className="job-card__company-initial">
            {job.company.charAt(0)}
          </span>

          <div>
            <h3>{job.company}</h3>
            <p>{job.location}</p>
          </div>
        </div>

        <span className="job-card__type">{job.type}</span>
      </div>

      <div className="job-card__details">
        <h2>{job.title}</h2>

        <p className="job-card__description">
          {job.description}
        </p>

        <div className="job-card__tags">
          {job.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>

      <div className="job-card__footer">
        <div>
          <strong>{job.salary}</strong>
          <p>{job.posted}</p>
        </div>

        <a href={`/jobs/${job.id}`} className="job-card__link">
          View job <span>↗</span>
        </a>
      </div>
    </article>
  );
}

export default JobCard;
