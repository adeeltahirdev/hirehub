import "./Jobs.css";
import JobCard from "../../components/common/JobCard";
import { useEffect, useState } from "react";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "PixelCraft Studios",
    location: "Lahore, Pakistan",
    type: "Full-time",
    workplace: "On-site",
    salary: "PKR 80k – 120k",
    posted: "Posted 2 days ago",
    description:
      "Build engaging web experiences using modern frontend technologies.",
    skills: ["React", "JavaScript", "CSS"],
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Northstar Digital",
    location: "Remote",
    type: "Contract",
    workplace: "Remote",
    salary: "PKR 70k – 100k",
    posted: "Posted 3 days ago",
    description:
      "Design thoughtful digital experiences and intuitive interfaces.",
    skills: ["Figma", "Prototyping", "UI Design"],
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "Vertex Solutions",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    workplace: "Hybrid",
    salary: "PKR 100k – 150k",
    posted: "Posted 1 day ago",
    description: "Develop reliable APIs and build modern application systems.",
    skills: ["Node.js", "Express", "MongoDB"],
  },
  {
    id: 4,
    title: "Digital Marketing Specialist",
    company: "Growth Avenue",
    location: "Karachi, Pakistan",
    type: "Full-time",
    workplace: "On-site",
    salary: "PKR 60k – 90k",
    posted: "Posted 4 days ago",
    description: "Plan and execute digital campaigns to grow brand awareness.",
    skills: ["SEO", "Marketing", "Analytics"],
  },
  {
    id: 5,
    title: "React Developer",
    company: "Code District",
    location: "Remote",
    type: "Part-time",
    workplace: "Remote",
    salary: "PKR 50k – 80k",
    posted: "Posted 5 days ago",
    description: "Build and maintain responsive applications using React.",
    skills: ["React", "JavaScript", "REST APIs"],
  },
  {
    id: 6,
    title: "Product Designer",
    company: "Studio Eleven",
    location: "Lahore, Pakistan",
    type: "Contract",
    workplace: "Hybrid",
    salary: "PKR 90k – 130k",
    posted: "Posted 6 days ago",
    description:
      "Create user-focused product experiences from concept to delivery.",
    skills: ["Figma", "UI Design", "Research"],
  },
];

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
