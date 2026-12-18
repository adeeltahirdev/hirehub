
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import candidateNavigation from '../../../data/candidateNavigation';

import './Resume.css';

function Resume() {
  const fileInputRef = useRef(null);

  const [currentResume, setCurrentResume] = useState({
    name: 'Alex_Morgan_Resume.pdf',
    size: '1.8 MB',
    uploadedAt: 'December 15, 2026',
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a PDF, DOC, or DOCX file.');
      setSelectedFile(null);
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size must not exceed 5 MB.');
      setSelectedFile(null);
      e.target.value = '';
      return;
    }

    setError('');
    setSelectedFile(file);
  };

  const handleSave = () => {
    if (!selectedFile) return;

    setCurrentResume({
      name: selectedFile.name,
      size: `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`,
      uploadedAt: new Date().toLocaleDateString(),
    });

    setSelectedFile(null);
    setError('');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    alert('Resume updated successfully!');
  };

  const handleRemove = () => {
    setCurrentResume(null);
    setSelectedFile(null);
    setError('');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <DashboardLayout
      title="Candidate"
      navigation={candidateNavigation}
    >
      <div className="resume-page">

        <header className="resume-page-header">
          <div>
            <span className="section-eyebrow">YOUR DOCUMENTS</span>
            <h1>Resume Management</h1>
            <p>Keep your professional experience ready for your next opportunity.</p>
          </div>

          <Link to="/candidate/profile" className="resume-profile-link">
            Edit profile →
          </Link>
        </header>

        <section className="resume-upload-section">
          <div className="resume-section-heading">
            <span>01 / YOUR RESUME</span>
            <h2>Upload your resume</h2>
            <p>
              Add your latest resume so employers can learn more
              about your qualifications and experience.
            </p>
          </div>

          <div className="resume-upload-area">
            <div className="resume-upload-icon">↑</div>

            <h3>Choose a resume to upload</h3>

            <p>
              Select a PDF, DOC, or DOCX file from your device.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              hidden
            />

            <button
              type="button"
              className="resume-choose-button"
              onClick={() => fileInputRef.current.click()}
            >
              Browse files
            </button>

            <span className="resume-upload-note">
              Maximum file size: 5 MB
            </span>
          </div>

          {error && (
            <p className="resume-error">{error}</p>
          )}

          {selectedFile && (
            <div className="resume-selected-file">
              <div>
                <strong>{selectedFile.name}</strong>
                <span>
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  setError('');
                  fileInputRef.current.value = '';
                }}
              >
                Remove
              </button>
            </div>
          )}

          {selectedFile && (
            <button
              type="button"
              className="resume-save-button"
              onClick={handleSave}
            >
              Save resume
            </button>
          )}
        </section>

        <section className="resume-current-section">
          <div className="resume-section-heading">
            <span>02 / CURRENT DOCUMENT</span>
            <h2>Your uploaded resume</h2>
            <p>
              This is the resume associated with your candidate profile.
            </p>
          </div>

          {currentResume ? (
            <div className="resume-file-card">
              <div className="resume-file-icon">PDF</div>

              <div className="resume-file-info">
                <h3>{currentResume.name}</h3>
                <span>
                  {currentResume.size} · Uploaded {currentResume.uploadedAt}
                </span>
              </div>

              <div className="resume-file-actions">
                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                >
                  Replace
                </button>

                <button
                  type="button"
                  className="resume-remove-button"
                  onClick={handleRemove}
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <div className="resume-empty-state">
              <h3>No resume uploaded</h3>
              <p>
                Upload your resume to make it available when applying
                for jobs.
              </p>
            </div>
          )}
        </section>

        <section className="resume-tips">
          <h3>A few tips for your resume</h3>

          <ul>
            <li>Keep your contact information up to date.</li>
            <li>Highlight relevant skills and experience.</li>
            <li>Use a clear and professional format.</li>
            <li>Update your resume whenever you gain new experience.</li>
          </ul>
        </section>

      </div>
    </DashboardLayout>
  );
}

export default Resume;
