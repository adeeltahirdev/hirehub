
import './Home.css';
import JobCard from '../../components/common/JobCard';

const categories = [
  { id: 1, name: 'Software & Technology', count: '120+ jobs' },
  { id: 2, name: 'Design & Creative', count: '85+ jobs' },
  { id: 3, name: 'Marketing', count: '64+ jobs' },
  { id: 4, name: 'Finance & Accounting', count: '48+ jobs' },
  { id: 5, name: 'Sales', count: '92+ jobs' },
  { id: 6, name: 'Customer Support', count: '37+ jobs' },
];

const featuredJobs = [
    {
        id: 1,
        title: 'Frontend Developer',
        company: 'Tech Solutions Inc.',
        location: 'New York, NY',
        type: 'Full-time',
        salary: '$80,000 - $100,000',
        posted: '2 days ago',
        description: 'We are looking for a skilled frontend developer to join our team.',
        skills: ['React', 'JavaScript', 'CSS'],
    },
    {
        id: 2,
        title: 'UI/UX Designer',
        company: 'Creative Minds Studio',
        location: 'San Francisco, CA',
        type: 'Contract',
        salary: '$60/hr - $80/hr',
        posted: '5 days ago',
        description: 'Seeking a talented UI/UX designer to create engaging user experiences.',
        skills: ['Figma', 'Adobe XD', 'User Research'],
    },
      {
    id: 3,
    title: 'Backend Developer',
    company: 'Vertex Solutions',
    location: 'Islamabad, Pakistan',
    type: 'Full-time',
    salary: 'PKR 100k – 150k',
    posted: 'Posted 1 day ago',
    description:
      'Develop reliable APIs, manage databases, and build the systems powering modern applications.',
    skills: ['Node.js', 'Express', 'MongoDB'],
  },
]

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </p>

          <h1>
            Find work that
            <br />
            <span>moves you forward.</span>
          </h1>

          <p className="hero__description">
            Discover opportunities that match your skills,
            ambitions, and the future you want to build.
          </p>

          <form className="hero__search">
            <input
              type="text"
              placeholder="Job title, keyword or company"
            />
            <button type="button">Find jobs</button>
          </form>

          <p className="hero__hint">
            Explore opportunities from companies looking for
            people like you.
          </p>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-content">
            <span className="hero__visual-label">
              THE RIGHT OPPORTUNITY
            </span>

            <h2>Your skills have a place here.</h2>

            <p>
              Take the next step in your professional journey.
            </p>

            <div className="hero__visual-footer">
              <span>Discover. Connect. Grow.</span>
              <span>01 / 03</span>
            </div>
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="categories__header">
          <div>
            <p className="section-eyebrow">FIND YOUR DIRECTION</p>
            <h2>Explore by category</h2>
            <p>
              Find opportunities in the fields where you want
              to make an impact.
            </p>
          </div>

          <a href="/jobs" className="categories__view-all">
            View all jobs →
          </a>
        </div>

        <div className="categories__grid">
          {categories.map((category) => (
            <a
              href="/jobs"
              className="category"
              key={category.id}
            >
              <div className="category__top">
                <span>0{category.id}</span>
                <span className="category__arrow">↗</span>
              </div>

              <h3>{category.name}</h3>

              <p>{category.count}</p>
            </a>
          ))}
        </div>
      </section>


    <section className="featured-jobs">
        <div className="featured-jobs__header">
            <div>
            <p className="section-eyebrow">OPPORTUNITIES FOR YOU</p>
            <h2>Featured jobs</h2>
            <p>
                A selection of opportunities worth taking a closer look at.
            </p>
            </div>

            <a href="/jobs" className="featured-jobs__view-all">
            Browse all jobs →
            </a>
        </div>

        <div className="featured-jobs__grid">
            {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
            ))}
        </div>
    </section>

    <section className='employer-cta'>
            <div className='employer-cta__content'>
                <p className='employer-cta__eyebrow'>
                    FOR EMPLOYERS
                </p>
                <h2>
                    Great people make
                    <br />
                    great companies.
                </h2>

                <p className='employer-cta__description'>
                    Find the people who will help your business move forward.
                    Create your company profile and connect with talent that
                    matches your needs.
                </p>

                <a href="/register?role=employer" className='employer-cta__button'>
                    Find your next hire <span>↗</span>
                </a>
            </div>

            <div className="employer-cta__aside">
                <span className="employer-cta__number">02</span>

                <div>
                <h3>Build your team.</h3>
                <p>
                    Meet talented professionals and make your next great hire.
                </p>
                </div>

                <span className="employer-cta__signature">
                HIREHUB / EMPLOYERS
                </span>
            </div>
    </section>

    </main>
  );
}

export default Home;
