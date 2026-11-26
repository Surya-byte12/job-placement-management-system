import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { recruiterService } from '../../services/jobService';
import toast from 'react-hot-toast';

function RecruiterDashboard() {
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    totalShortlisted: 0,
    totalRejected: 0,
    totalHired: 0,
  });
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, jobsResponse] = await Promise.all([
        recruiterService.getStats(),
        recruiterService.getJobs({ page: 0, size: 5 }),
      ]);

      setStats(statsResponse.data);
      setRecentJobs(jobsResponse.data.content);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="recruiter-dashboard">
      <div className="dashboard-header">
        <h1>Recruiter Dashboard</h1>
        <p>Manage your hiring pipeline and track candidate progress.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-info">
            <span className="stat-value">{stats.totalJobs}</span>
            <span className="stat-label">Jobs Posted</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📬</div>
          <div className="stat-info">
            <span className="stat-value">{stats.totalApplications}</span>
            <span className="stat-label">Applications</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-info">
            <span className="stat-value">{stats.totalShortlisted}</span>
            <span className="stat-label">Shortlisted</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <span className="stat-value">{stats.totalHired}</span>
            <span className="stat-label">Hired</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Recent Jobs</h2>
            <Link to="/recruiter/manage-jobs" className="view-all">View All</Link>
          </div>
          {recentJobs.length === 0 ? (
            <p className="empty-message">No jobs posted yet. <Link to="/recruiter/create-job">Create your first job</Link></p>
          ) : (
            <div className="job-list-small">
              {recentJobs.map((job) => (
                <Link key={job.id} to={`/recruiter/manage-jobs`} className="job-item-small">
                  <div>
                    <h4>{job.title}</h4>
                    <p>{job.location} • {job.jobType}</p>
                  </div>
                  <span className={`status-badge ${job.isActive ? 'status-active' : 'status-inactive'}`}>
                    {job.isActive ? 'Active' : 'Inactive'}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="action-buttons">
            <Link to="/recruiter/create-job" className="action-btn">
              <span className="action-icon">➕</span>
              <span>Create Job</span>
            </Link>
            <Link to="/recruiter/company" className="action-btn">
              <span className="action-icon">🏢</span>
              <span>Company Profile</span>
            </Link>
            <Link to="/recruiter/applicants" className="action-btn">
              <span className="action-icon">👥</span>
              <span>View Applicants</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default RecruiterDashboard;