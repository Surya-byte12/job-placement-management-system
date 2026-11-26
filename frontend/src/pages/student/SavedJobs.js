import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../../services/jobService';
import toast from 'react-hot-toast';

function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalElements: 0 });

  useEffect(() => {
    fetchSavedJobs();
  }, [pagination.page]);

  const fetchSavedJobs = async () => {
    setLoading(true);
    try {
      const response = await studentService.getSavedJobs({ page: pagination.page, size: pagination.size });
      setJobs(response.data.content);
      setPagination(prev => ({
        ...prev,
        totalElements: response.data.totalElements,
      }));
    } catch (error) {
      toast.error('Failed to load saved jobs');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleUnsave = async (jobId) => {
    try {
      await studentService.unsaveJob(jobId);
      toast.success('Job removed from saved');
      fetchSavedJobs();
    } catch (error) {
      toast.error('Failed to remove job');
    }
  };

  const handleApply = (jobId) => {
    window.location.href = `/jobs/${jobId}`;
  };

  if (loading) return <div className="loading">Loading saved jobs...</div>;

  return (
    <div className="saved-jobs">
      <div className="page-header">
        <h1>Saved Jobs</h1>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state">
          <h3>No saved jobs yet</h3>
          <p>Start browsing jobs and save the ones you like!</p>
          <Link to="/student/jobs" className="btn btn-primary">Browse Jobs</Link>
        </div>
      ) : (
        <>
          <div className="jobs-grid">
            {jobs.map((job) => (
              <article key={job.id} className="job-card">
                <div className="job-card-header">
                  <div>
                    <h3>{job.title}</h3>
                    <p className="company-name">{job.company?.name}</p>
                  </div>
                  <span className={`job-type ${job.jobType?.toLowerCase()}`}>{job.jobType}</span>
                </div>
                <div className="job-card-details">
                  <span className="location">📍 {job.location}</span>
                  <span className="salary">${job.minSalary?.toLocaleString()} - ${job.maxSalary?.toLocaleString()}</span>
                </div>
                <p className="job-description">{job.description?.substring(0, 150)}...</p>
                <div className="job-card-actions">
                  <Link to={`/jobs/${job.id}`} className="btn btn-outline">View Details</Link>
                  <button onClick={() => handleApply(job.id)} className="btn btn-primary">Apply</button>
                  <button onClick={() => handleUnsave(job.id)} className="btn btn-danger">Remove</button>
                </div>
              </article>
            ))}
          </div>

          {pagination.totalElements > 0 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 0}
                className="btn btn-outline"
              >
                Previous
              </button>
              <span>Page {pagination.page + 1} of {Math.ceil(pagination.totalElements / pagination.size)}</span>
              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={(pagination.page + 1) * pagination.size >= pagination.totalElements}
                className="btn btn-outline"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default SavedJobs;