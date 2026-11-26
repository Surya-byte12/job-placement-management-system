import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../../services/jobService';
import toast from 'react-hot-toast';

function StudentApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalElements: 0 });
  const [withdrawingId, setWithdrawingId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, [pagination.page]);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const response = await studentService.getApplications({ page: pagination.page, size: pagination.size });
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

  const handleWithdraw = async (applicationId) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) return;
    setWithdrawingId(applicationId);
    try {
      await studentService.withdrawApplication(applicationId);
      toast.success('Application withdrawn');
      fetchApplications();
    } catch (error) {
      toast.error('Failed to withdraw application');
    } finally {
      setWithdrawingId(null);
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

  if (loading) return <div className="loading">Loading applications...</div>;

  return (
    <div className="student-applications">
      <div className="page-header">
        <h1>My Applications</h1>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state">
          <h3>No applications yet</h3>
          <p>Start applying to jobs to build your application history.</p>
          <Link to="/student/jobs" className="btn btn-primary">Browse Jobs</Link>
        </div>
      ) : (
        <>
          <div className="applications-table">
            <table>
              <thead>
                <tr>
                  <th>Job</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <Link to={`/jobs/${app.job?.id}`}>{app.job?.title}</Link>
                    </td>
                    <td>{app.job?.company?.name}</td>
                    <td>{app.job?.location}</td>
                    <td>{app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : '-'}</td>
                    <td>
                      <span className={`status-badge ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Link to={`/jobs/${app.job?.id}`} className="btn btn-sm btn-outline">View</Link>
                        {app.status === 'APPLIED' && (
                          <button
                            onClick={() => handleWithdraw(app.id)}
                            disabled={withdrawingId === app.id}
                            className="btn btn-sm btn-danger"
                          >
                            Withdraw
                          </button>
                        )}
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

export default StudentApplications;