import "./Jobs.css";
import JobCard from "../../components/common/JobCard";
import { useEffect, useState } from "react";
import { jobs } from "../../data/jobs";


function Jobs() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All");
  const [workplace, setWorkplace] = useState("All");

  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const jobsPerPage = 4;

  const filteredJobs = jobs.filter((job) => {
    const searchTerm = keyword.toLowerCase().trim();
    const locationTerm = location.toLowerCase().trim();

    const matchesKeyword =
      job.title.toLowerCase().includes(searchTerm) ||
      job.company.toLowerCase().includes(searchTerm) ||
      job.skills.some((skill) => skill.toLowerCase().includes(searchTerm));

    const matchesLocation = job.location.toLowerCase().includes(locationTerm);

    const matchesJobType = jobType === "All" || job.type === jobType;

    const matchesWorkplace = workplace === "All" || job.workplace === workplace;

    return (
      matchesKeyword && matchesLocation && matchesJobType && matchesWorkplace
    );
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return a.id - b.id;

      case "salary-high":
        return (
          Number(b.salary.match(/\d+/g)?.[1] || 0) -
          Number(a.salary.match(/\d+/g)?.[1] || 0)
        );

      case "salary-low":
        return (
          Number(a.salary.match(/\d+/g)?.[0] || 0) -
          Number(b.salary.match(/\d+/g)?.[0] || 0)
        );

      case "newest":
      default:
        return b.id - a.id;
    }
  });

  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);

  const startIndex = (currentPage - 1) * jobsPerPage;

  const paginatedJobs = sortedJobs.slice(startIndex, startIndex + jobsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [keyword, location, jobType, workplace, sortBy]);

  return (
    <main className="jobs-page">
      <section className="jobs-page__intro">
        <p className="section-eyebrow">YOUR NEXT OPPORTUNITY</p>
        <h1>Find a job worth getting excited about.</h1>
        <p>
          Explore opportunities from companies looking for people ready to make
          a difference.
        </p>
      </section>

      <section className="jobs-page__content">
        <div className="jobs-page__heading">
          <div>
            <h2>Available opportunities</h2>
            <p>{sortedJobs.length} opportunities found</p>
          </div>

          <div className="jobs-page__sort">
            <label htmlFor="sortBy">Sort by</label>

            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="salary-high">Highest salary</option>
              <option value="salary-low">Lowest salary</option>
            </select>
          </div>
        </div>

        <div className="jobs-filters">
          <div className="jobs-filters__search">
            <label htmlFor="keyword">Keyword</label>
            <input
              id="keyword"
              type="text"
              placeholder="Job title, company or skill"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div className="jobs-filters__search">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              placeholder="City or remote"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="jobs-filters__select">
            <label htmlFor="jobType">Job type</label>
            <select
              id="jobType"
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
            >
              <option value="All">All types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div className="jobs-filters__select">
            <label htmlFor="workplace">Workplace</label>
            <select
              id="workplace"
              value={workplace}
              onChange={(e) => setWorkplace(e.target.value)}
            >
              <option value="All">All workplaces</option>
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <button
            type="button"
            className="jobs-filters__reset"
            onClick={() => {
              setKeyword("");
              setLocation("");
              setJobType("All");
              setWorkplace("All");
            }}
          >
            Reset filters
          </button>
        </div>

        <div className="jobs-page__list">
          {paginatedJobs.length > 0 ? (
            paginatedJobs.map((job) => <JobCard key={job.id} job={job} />)
          ) : (
            <div className="jobs-page__empty">
              <h3>No jobs found</h3>
              <p>Try changing your search terms or removing some filters.</p>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="jobs-pagination">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                type="button"
                key={index + 1}
                className={currentPage === index + 1 ? "active" : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Jobs;
