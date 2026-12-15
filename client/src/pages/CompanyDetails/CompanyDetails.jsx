
import { useParams, Link } from 'react-router-dom';

import { companies } from '../../data/companies';
import { jobs } from '../../data/jobs';

import JobCard from '../../components/common/JobCard';

import './CompanyDetails.css';

function CompanyDetails() {
  const { id } = useParams();

  // Find the company using the URL parameter.
  const company = companies.find(
    (company) => company.id === Number(id)
  );

  // Find jobs posted by this company.
  const companyJobs = jobs.filter(
    (job) => job.company === company?.name
  );

  if (!company) {
    return (
      <main className="company-details">
        <div className="company-details__container">
          <h1>Company not found</h1>
          <Link to="/companies" className="company-details__back">
            ← Back to companies
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="company-details">
      <div className="company-details__container">

        <Link to="/companies" className="company-details__back">
          ← Back to companies
        </Link>

        <section className="company-details__header">
          <div className="company-details__identity">
            <span className="company-details__initial">
              {company.name.charAt(0)}
            </span>

            <div>
              <p>{company.industry}</p>
              <h1>{company.name}</h1>
              <span>{company.location}</span>
            </div>
          </div>

          <div className="company-details__positions">
            <strong>{companyJobs.length}</strong>
            <span>Open positions</span>
          </div>
        </section>

        <section className="company-details__about">
          <h2>About the company</h2>
          <p>{company.description}</p>

          <div className="company-details__info">
            <div>
              <span>Industry</span>
              <strong>{company.industry}</strong>
            </div>

            <div>
              <span>Location</span>
              <strong>{company.location}</strong>
            </div>

            <div>
              <span>Open positions</span>
              <strong>{companyJobs.length}</strong>
            </div>
          </div>
        </section>

        <section className="company-details__jobs">
          <div className="company-details__jobs-heading">
            <div>
              <p>CAREER OPPORTUNITIES</p>
              <h2>Open positions</h2>
            </div>

            <span>{companyJobs.length} jobs available</span>
          </div>

          {companyJobs.length > 0 ? (
            <div className="company-details__jobs-grid">
              {companyJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <p className="company-details__empty">
              This company currently has no open positions.
            </p>
          )}
        </section>

      </div>
    </main>
  );
}

export default CompanyDetails;
