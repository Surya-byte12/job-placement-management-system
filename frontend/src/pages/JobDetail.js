import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await jobService.getById(id);
      setJob(response.data);
    } catch (error) {
      toast.error('Job not found');
      navigate('/jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setApplying(true);
    try {
      await jobService.apply(id, coverLetter);
      toast.success('Application submitted successfully!');
      setCoverLetter('');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  const handleSave = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      if (saved) {
        await jobService.unsave(id);
        setSaved(false);
        toast.success('Job removed from saved');
      } else {
        await jobService.save(id);
        setSaved(true);
        toast.success('Job saved!');
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save job');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!job) return <div className="empty-state">Job not found</div>;

  return (
    <div className="job-detail-page">
      <nav className="breadcrumb">
        <div className="container">
          <Link to="/jobs">Jobs</Link> / {job.title}
        </div>
      </nav>

      <div className="container">
        <article className="job-detail">
          <header className="job-detail-header">
            <div>
              <span className={`job-type ${job.jobType?.toLowerCase()}`}>{job.jobType}</span>
              <h1>{job.title}</h1>
              <p className="company-name">{job.company?.name}</p>
            </div>
            <div className="job-detail-meta">
              <span className="location">📍 {job.location}</span>
              <span className="salary">${job.minSalary?.toLocaleString()} - ${job.maxSalary?.toLocaleString()} {job.currency}</span>
            </div>
          </header>

          <div className="job-detail-actions">
            {user?.role === 'STUDENT' && (
              <>
                <button
                  onClick={handleSave}
                  className={saved ? 'btn btn-primary' : 'btn btn-outline'}
                >
                  {saved ? 'Saved' : 'Save Job'}
                </button>
                <button
                  onClick={() => document.getElementById('apply-form')?.scrollIntoView()}
                  className="btn btn-primary"
                >
                  Apply Now
                </button>
              </>
            )}
          </div>

          <div className="job-detail-content">
            <section className="job-section">
              <h2>Description</h2>
              <p>{job.description}</p>
            </section>

            {job.responsibilities && (
              <section className="job-section">
                <h2>Responsibilities</h2>
                <p>{job.responsibilities}</p>
              </section>
            )}

            {job.requirements && (
              <section className="job-section">
                <h2>Requirements</h2>
                <p>{job.requirements}</p>
              </section>
            )}

            <section className="job-section">
              <h2>Details</h2>
              <div className="details-grid">
                <div><strong>Work Type:</strong> {job.workType}</div>
                <div><strong>Job Type:</strong> {job.jobType}</div>
                <div><strong>Posted:</strong> {new Date(job.createdAt).toLocaleDateString()}</div>
              </div>
            </section>

            {user?.role === 'STUDENT' && (
              <section id="apply-form" className="job-section apply-section">
                <h2>Apply for this Position</h2>
                <form onSubmit={handleApply} className="apply-form">
                  <div className="form-group">
                    <label htmlFor="coverLetter">Cover Letter</label>
                    <textarea
                      id="coverLetter"
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      rows="6"
                      placeholder="Tell us why you're a great fit for this role..."
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={applying}>
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              </section>
            )}
          </div>

          <aside className="company-sidebar">
            <div className="company-card">
              <img src={job.company?.logoUrl} alt={job.company?.name} className="company-logo" />
              <h3>{job.company?.name}</h3>
              <p className="company-location">{job.company?.location}</p>
              {job.company?.website && (
                <a href={job.company.website} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  Visit Website
                </a>
              )}
              <div className="company-info">
                {job.company?.description && (
                  <p>{job.company.description}</p>
                )}
              </div>
            </div>
          </aside>
        </article>
      </div>
    </div>
  );
}

export default JobDetail;