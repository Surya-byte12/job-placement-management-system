import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/jobService';
import toast from 'react-hot-toast';

function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalElements: 0 });
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, [pagination.page]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await adminService.getJobs({ page: pagination.page, size: pagination.size });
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

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    setDeletingId(jobId);
    try {
      await adminService.deleteJob(jobId);
      toast.success('Job deleted');
      fetchJobs();
    } catch (error) {
      toast.error('Failed to delete job');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <div className="loading">Loading jobs...</div>;

  return (
    <div className="admin-jobs">
      <div className="page-header">
        <h1>Job Management</h1>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state">
          <h3>No jobs found</h3>
        </div>
      ) : (
        <>
          <div className="jobs-table">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th>Posted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                    </td>
                    <td>{job.company?.name}</td>
                    <td>{job.location}</td>
                    <td>{job.jobType}</td>
                    <td>${job.minSalary?.toLocaleString()} - ${job.maxSalary?.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${job.isActive ? 'status-active' : 'status-inactive'}`}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : '-'}</td>
                    <td>
                      <div className="action-buttons">
                        <Link to={`/jobs/${job.id}`} className="btn btn-sm btn-outline">View</Link>
                        <button
                          onClick={() => handleDelete(job.id)}
                          disabled={deletingId === job.id}
                          className="btn btn-sm btn-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default AdminJobs;