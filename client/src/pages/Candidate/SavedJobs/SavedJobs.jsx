
import { useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import JobCard from '../../../components/common/JobCard';
import candidateNavigation from '../../../data/candidateNavigation';
import { jobs } from '../../../data/jobs';

import './SavedJobs.css';

function SavedJobs() {
  // Temporary saved job IDs for our frontend demo.
  const [savedJobIds, setSavedJobIds] = useState([1, 3, 5]);

  // Get the complete job objects from our shared jobs data.
  const savedJobs = jobs.filter((job) =>
    savedJobIds.includes(job.id)
  );

  // Remove a job from the saved list.
  const handleRemoveJob = (jobId) => {
    setSavedJobIds((previousIds) =>
      previousIds.filter((id) => id !== jobId)
    );
  };

  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div className="saved-jobs-page">
        <header className="saved-jobs-header">
          <div>
            <span className="dashboard-eyebrow">YOUR CAREER</span>
            <h1>Saved jobs</h1>
            <p>
              Keep track of opportunities you'd like to explore.
            </p>
          </div>

          <Link to="/jobs" className="saved-jobs-browse">
            Browse jobs
          </Link>
        </header>

        <div className="saved-jobs-summary">
          <span>BOOKMARKED OPPORTUNITIES</span>
          <strong>{savedJobs.length}</strong>
          <p>
            {savedJobs.length === 1
              ? 'job saved for later'
              : 'jobs saved for later'}
          </p>
        </div>

        {savedJobs.length > 0 ? (
          <section className="saved-jobs-list">
            <div className="saved-jobs-list-header">
              <h2>Your collection</h2>
              <span>{savedJobs.length} saved</span>
            </div>

            {savedJobs.map((job) => (
              <div className="saved-job-item" key={job.id}>
                <JobCard job={job} />

                <button
                  type="button"
                  className="saved-job-remove"
                  onClick={() => handleRemoveJob(job.id)}
                >
                  Remove from saved
                </button>
              </div>
            ))}
          </section>
        ) : (
          <div className="saved-jobs-empty">
            <span className="saved-jobs-empty-icon">♡</span>
            <h2>No saved jobs yet</h2>
            <p>
              When you find an opportunity worth considering,
              save it and come back to it here.
            </p>
            <Link to="/jobs" className="saved-jobs-browse">
              Explore available jobs
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default SavedJobs;
