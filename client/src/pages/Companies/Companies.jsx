
import { useState } from 'react';
import { companies } from '../../data/companies';
import { Link } from 'react-router-dom';

import './Companies.css';

function Companies() {
  const [keyword, setKeyword] = useState('');

  const filteredCompanies = companies.filter((company) => {
    const search = keyword.toLowerCase();

    return (
      company.name.toLowerCase().includes(search) ||
      company.industry.toLowerCase().includes(search) ||
      company.location.toLowerCase().includes(search)
    );
  });

  return (
    <main className="companies-page">
      <section className="companies-page__intro">
        <p className="companies-page__eyebrow">
          DISCOVER YOUR NEXT WORKPLACE
        </p>

        <h1>Find a company where you belong.</h1>

        <p>
          Explore organizations, discover what they do, and find
          opportunities to grow your career.
        </p>

        <input
          type="text"
          placeholder="Search companies, industries or locations..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </section>

      <section className="companies-page__directory">
        <div className="companies-page__heading">
          <div>
            <p>THE DIRECTORY</p>
            <h2>Explore companies</h2>
          </div>

          <span>{filteredCompanies.length} companies</span>
        </div>

        {filteredCompanies.length > 0 ? (
          <div className="companies-grid">
            {filteredCompanies.map((company) => (
              <article className="company-card" key={company.id}>
                <div className="company-card__header">
                  <span className="company-card__initial">
                    {company.name.charAt(0)}
                  </span>

                  <span className="company-card__industry">
                    {company.industry}
                  </span>
                </div>

                <h3>{company.name}</h3>

                <p className="company-card__location">
                  {company.location}
                </p>

                <p className="company-card__description">
                  {company.description}
                </p>

                <div className="company-card__footer">
                  <span>
                    {company.openPositions} open positions
                  </span>

                  <Link to={`/companies/${company.id}`} className="company-card__explore">
                    Explore company ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="companies-page__empty">
            No companies found. Try another search.
          </p>
        )}
      </section>
    </main>
  );
}

export default Companies;
