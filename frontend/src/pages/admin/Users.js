import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/jobService';
import toast from 'react-hot-toast';

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalElements: 0 });
  const [filterRole, setFilterRole] = useState('');
  const [togglingId, setTogglingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, [pagination.page, filterRole]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await adminService.getUsers({ role: filterRole || undefined, page: pagination.page, size: pagination.size });
      setUsers(response.data.content);
      setPagination(prev => ({
        ...prev,
        totalElements: response.data.totalElements,
      }));
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleToggleStatus = async (user) => {
    setTogglingId(user.id);
    try {
      await adminService.toggleUserStatus(user.id);
      toast.success(`User ${user.enabled ? 'disabled' : 'enabled'}`);
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;
    try {
      await adminService.deleteUser(userId);
      toast.success('User deleted');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to delete user');
    }
  };

  if (loading) return <div className="loading">Loading users...</div>;

  return (
    <div className="admin-users">
      <div className="page-header">
        <h1>User Management</h1>
      </div>

      <div className="filters-bar">
        <select value={filterRole} onChange={(e) => { setFilterRole(e.target.value); setPagination(prev => ({ ...prev, page: 0 })); }}>
          <option value="">All Roles</option>
          <option value="STUDENT">Student</option>
          <option value="RECRUITER">Recruiter</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>

      {users.length === 0 ? (
        <div className="empty-state">
          <h3>No users found</h3>
        </div>
      ) : (
        <>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.firstName} {user.lastName}</td>
                    <td>{user.email}</td>
                    <td><span className="role-badge">{user.role}</span></td>
                    <td>
                      <span className={user.enabled ? 'status-active' : 'status-inactive'}>
                        {user.enabled ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleToggleStatus(user)}
                          disabled={togglingId === user.id}
                          className={`btn btn-sm ${user.enabled ? 'btn-warning' : 'btn-success'}`}
                        >
                          {user.enabled ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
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

export default AdminUsers;