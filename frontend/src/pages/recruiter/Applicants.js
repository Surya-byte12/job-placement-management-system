import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { recruiterService } from '../../services/jobService';
import toast from 'react-hot-toast';

function RecruiterApplicants() {
  const [searchParams] = useSearchParams();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalElements: 0 });
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    if (searchParams.get('jobId')) {
      fetchApplications();
    }
  }, [pagination.page, searchParams.get('jobId')]);

  const fetchApplications = async () => {
    const jobId = searchParams.get('jobId');
    if (!jobId) return;
    setLoading(true);
    try {
      const response = await recruiterService.getApplications(parseInt(jobId), { page: pagination.page, size: pagination.size });
      setApplications(response.data.content);
      setPagination(prev => ({
        ...prev,
        totalElements: response.data.totalElements,
      }));
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleStatusUpdate = async (applicationId, status, rejectionReason) => {
    setUpdatingId(applicationId);
    try {
      await recruiterService.updateApplicationStatus(applicationId, status, rejectionReason);
      toast.success(`Application ${status.toLowerCase()}`);
      fetchApplications();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'APPLIED': return 'status-applied';
      case 'SHORTLISTED': return 'status-shortlisted';
      case 'REJECTED': return 'status-rejected';
      case 'HIRED': return 'status-hired';
      case 'WITHDRAWN': return 'status-withdrawn';
      default: return '';
    }
  };

  if (!searchParams.get('jobId')) {
    return (
      <div className="recruiter-applicants">
        <div className="page-header">
          <h1>Applicants</h1>
        </div>
        <div className="empty-state">
          <p>Select a job from <Link to="/recruiter/manage-jobs">Manage Jobs</Link> to view applicants.</p>
        </div>
      </div>
    );
  }

  if (loading) return <div className="loading">Loading applicants...</div>;

  return (
    <div className="recruiter-applicants">
      <div className="page-header">
        <h1>Applicants</h1>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state">
          <h3>No applications yet</h3>
          <p>Applications will appear here when candidates apply to this job.</p>
        </div>
      ) : (
        <>
          <div className="applications-table">
            <table>
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Email</th>
                  <th>Applied</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <div className="candidate-info">
                        <h4>{app.student?.firstName} {app.student?.lastName}</h4>
                      </div>
                    </td>
                    <td>{app.student?.email}</td>
                    <td>{app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : '-'}</td>
                    <td>
                      <span className={`status-badge ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleStatusUpdate(app.id, 'SHORTLISTED')}
                          disabled={updatingId === app.id || app.status === 'SHORTLISTED' || app.status === 'HIRED'}
                          className="btn btn-sm btn-primary"
                        >
                          Shortlist
                        </button>
                        <button
                          onClick={() => {
                            const reason = prompt('Rejection reason (optional):');
                            if (reason !== null) handleStatusUpdate(app.id, 'REJECTED', reason);
                          }}
                          disabled={updatingId === app.id || app.status === 'REJECTED' || app.status === 'HIRED'}
                          className="btn btn-sm btn-danger"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(app.id, 'HIRED')}
                          disabled={updatingId === app.id || app.status === 'HIRED'}
                          className="btn btn-sm btn-success"
                        >
                          Hire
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

export default RecruiterApplicants;