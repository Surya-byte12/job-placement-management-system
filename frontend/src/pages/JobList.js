import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../services/jobService';
import toast from 'react-hot-toast';

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalElements: 0 });
  const [filters, setFilters] = useState({
    title: '',
    location: '',
    jobType: '',
    minSalary: '',
    maxSalary: '',
  });

  useEffect(() => {
    fetchJobs();
  }, [pagination.page, filters]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page,
        size: pagination.size,
        ...filters,
      };
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === null) delete params[key];
      });
      const response = await jobService.getAll(params);
      setJobs(response.data.content);
      setPagination(prev => ({
        ...prev,
        totalElements: response.data.totalElements,
      }));
    } catch (error) {
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setPagination(prev => ({ ...prev, page: 0 }));
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  return (
    <div className="job-list-page">
      <div className="page-header">
        <h1>Available Jobs</h1>
      </div>

      <div className="filters-section">
        <form onSubmit={(e) => e.preventDefault()} className="filters-form">
          <div className="filter-row">
            <div className="form-group">
              <label htmlFor="title">Job Title</label>
              <input
                id="title"
                type="text"
                name="title"
                value={filters.title}
                onChange={handleFilterChange}
                placeholder="Search by title..."
              />
            </div>
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="City, State..."
              />
            </div>
            <div className="form-group">
              <label htmlFor="jobType">Job Type</label>
              <select
                id="jobType"
                name="jobType"
                value={filters.jobType}
                onChange={handleFilterChange}
              >
                <option value="">All Types</option>
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
                <option value="REMOTE">Remote</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="minSalary">Min Salary</label>
              <input
                id="minSalary"
                type="number"
                name="minSalary"
                value={filters.minSalary}
                onChange={handleFilterChange}
                placeholder="Min"
              />
            </div>
            <div className="form-group">
              <label htmlFor="maxSalary">Max Salary</label>
              <input
                id="maxSalary"
                type="number"
                name="maxSalary"
                value={filters.maxSalary}
                onChange={handleFilterChange}
                placeholder="Max"
              />
            </div>
            <button type="submit" className="btn btn-primary">Search</button>
            <button type="button" onClick={() => setFilters({ title: '', location: '', jobType: '', minSalary: '', maxSalary: '' })} className="btn btn-outline">Clear</button>
          </div>
        </form>
      </div>

      <div className="jobs-grid">
        {loading ? (
          <div className="loading">Loading jobs...</div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <p>No jobs found matching your criteria.</p>
          </div>
        ) : (
          jobs.map((job) => (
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
              </div>
            </article>
          ))
        )}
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
    </div>
  );
}

export default JobList;