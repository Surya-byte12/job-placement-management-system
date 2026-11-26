import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Find Your Dream Job</h1>
            <p>Connect with top companies and launch your career with our job placement platform.</p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary btn-large">Get Started as Student</Link>
              <Link to="/register?role=recruiter" className="btn btn-outline btn-large">Hire Talent</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose JobPlacement?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>For Students</h3>
              <ul>
                <li>Build professional profiles</li>
                <li>Search and filter jobs</li>
                <li>Track applications</li>
                <li>Save favorite jobs</li>
                <li>Manage resumes</li>
              </ul>
            </div>
            <div className="feature-card">
              <h3>For Recruiters</h3>
              <ul>
                <li>Post job openings</li>
                <li>Manage company profile</li>
                <li>Review applicants</li>
                <li>Track hiring stats</li>
                <li>Shortlist candidates</li>
              </ul>
            </div>
            <div className="feature-card">
              <h3>For Admins</h3>
              <ul>
                <li>Platform analytics</li>
                <li>User management</li>
                <li>Content moderation</li>
                <li>Company verification</li>
                <li>System monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of students and recruiters on JobPlacement today.</p>
          <Link to="/register" className="btn btn-primary btn-large">Create Free Account</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;