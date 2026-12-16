
import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <p className="about-eyebrow">ABOUT HIREHUB</p>

        <h1>
          Better opportunities.
          <br />
          Stronger futures.
        </h1>

        <p>
          We believe finding the right opportunity should be
          straightforward, transparent, and meaningful.
          HireHub brings talented people and ambitious
          companies closer together.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story__label">
          <p>OUR STORY</p>
          <span>01 — WHY WE EXIST</span>
        </div>

        <div className="about-story__content">
          <h2>
            A better way to connect talent with opportunity.
          </h2>

          <p>
            Finding a job is about more than submitting
            applications. It's about discovering a place
            where your skills matter and your career can grow.
          </p>

          <p>
            HireHub was created to make that connection easier.
            We provide candidates with a place to discover
            opportunities and help employers connect with
            people who can make a difference.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values__heading">
          <p>WHAT GUIDES US</p>
          <h2>Built around what matters.</h2>
        </div>

        <div className="about-values__grid">
          <article>
            <span>01</span>
            <h3>People first</h3>
            <p>
              Every meaningful career opportunity starts
              with understanding people and their ambitions.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Transparency</h3>
            <p>
              Clear information and straightforward
              experiences make better decisions possible.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Growth</h3>
            <p>
              We believe the right opportunity can help
              people and businesses move forward.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <p>YOUR NEXT CHAPTER</p>
        <h2>There's a place for your ambition.</h2>

        <div>
          <Link to="/jobs">Explore opportunities</Link>
          <Link to="/register?role=employer">
            Find your next hire
          </Link>
        </div>
      </section>

    </main>
  );
}

export default About;
