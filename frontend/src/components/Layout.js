import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavLinks = () => {
    switch (user?.role) {
      case 'STUDENT':
        return [
          { to: '/student/dashboard', label: 'Dashboard' },
          { to: '/student/jobs', label: 'Browse Jobs' },
          { to: '/student/saved-jobs', label: 'Saved Jobs' },
          { to: '/student/applications', label: 'My Applications' },
          { to: '/student/profile', label: 'Profile' },
          { to: '/student/resume', label: 'Resume' },
        ];
      case 'RECRUITER':
        return [
          { to: '/recruiter/dashboard', label: 'Dashboard' },
          { to: '/recruiter/company', label: 'Company Profile' },
          { to: '/recruiter/create-job', label: 'Create Job' },
          { to: '/recruiter/manage-jobs', label: 'Manage Jobs' },
          { to: '/recruiter/applicants', label: 'Applicants' },
        ];
      case 'ADMIN':
        return [
          { to: '/admin/dashboard', label: 'Dashboard' },
          { to: '/admin/users', label: 'Users' },
          { to: '/admin/companies', label: 'Companies' },
          { to: '/admin/jobs', label: 'Jobs' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <NavLink to="/" className="logo">JobPlacement</NavLink>
          <nav className="nav-links">
            <NavLink to="/jobs">Jobs</NavLink>
            {user ? (
              <>
                {getNavLinks().map((link) => (
                  <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? 'active' : ''}>
                    {link.label}
                  </NavLink>
                ))}
                <button onClick={handleLogout} className="btn btn-outline">Logout</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-outline">Login</NavLink>
                <NavLink to="/register" className="btn btn-primary">Register</NavLink>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 JobPlacement. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;