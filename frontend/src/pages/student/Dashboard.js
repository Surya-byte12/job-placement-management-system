import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../../services/jobService';
import toast from 'react-hot-toast';

function StudentDashboard() {
  const [stats, setStats] = useState({
    applications: 0,
    savedJobs: 0,
    profileComplete: 0,
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [appsResponse, savedResponse, jobsResponse] = await Promise.all([
        studentService.getApplications({ page: 0, size: 5 }),
        studentService.getSavedJobs({ page: 0, size: 5 }),
        studentService.browseJobs({ page: 0, size: 6 }),
      ]);

      setRecentApplications(appsResponse.data.content);
      setStats(prev => ({
        ...prev,
        applications: appsResponse.data.totalElements,
        savedJobs: savedResponse.data.totalElements,
      }));
      setRecommendedJobs(jobsResponse.data.content);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const getProfileComplete = () => {
    // This would be calculated based on profile data
    return 75;
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your job search overview.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <span className="stat-value">{stats.applications}</span>
            <span className="stat-label">Applications</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">❤️</div>
          <div className="stat-info">
            <span className="stat-value">{stats.savedJobs}</span>
            <span className="stat-label">Saved Jobs</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <span className="stat-value">{getProfileComplete()}%</span>
            <span className="stat-label">Profile Complete</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-section">
          <div className="section-header">
            <h2>Recent Applications</h2>
            <Link to="/student/applications" className="view-all">View All</Link>
          </div>
          {recentApplications.length === 0 ? (
            <p className="empty-message">No applications yet. <Link to="/student/jobs">Start applying</Link></p>
          ) : (
            <div className="application-list">
              {recentApplications.map((app) => (
                <div key={app.id} className="application-item">
                  <div className="app-info">
                    <h4>{app.job?.title}</h4>
                    <p>{app.job?.company?.name} • {app.job?.location}</p>
                  </div>
                  <span className={`status-badge ${app.status?.toLowerCase()}`}>{app.status}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <h2>Recommended Jobs</h2>
            <Link to="/student/jobs" className="view-all">View All</Link>
          </div>
          {recommendedJobs.length === 0 ? (
            <p className="empty-message">No jobs available at the moment.</p>
          ) : (
            <div className="job-list-small">
              {recommendedJobs.map((job) => (
                <Link key={job.id} to={`/jobs/${job.id}`} className="job-item-small">
                  <div>
                    <h4>{job.title}</h4>
                    <p>{job.company?.name} • {job.location}</p>
                  </div>
                  <span className="salary">${job.minSalary?.toLocaleString()} - ${job.maxSalary?.toLocaleString()}</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <Link to="/student/jobs" className="action-btn">
            <span className="action-icon">🔍</span>
            <span>Browse Jobs</span>
          </Link>
          <Link to="/student/profile" className="action-btn">
            <span className="action-icon">👤</span>
            <span>Update Profile</span>
          </Link>
          <Link to="/student/resume" className="action-btn">
            <span className="action-icon">📄</span>
            <span>Manage Resume</span>
          </Link>
          <Link to="/student/saved-jobs" className="action-btn">
            <span className="action-icon">❤️</span>
            <span>Saved Jobs</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;