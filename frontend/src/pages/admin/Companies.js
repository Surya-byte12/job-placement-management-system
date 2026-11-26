import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/jobService';
import toast from 'react-hot-toast';

function AdminCompanies() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, size: 10, totalElements: 0 });
  const [togglingId, setTogglingId] = useState(null);

  useEffect(() => {
    fetchCompanies();
  }, [pagination.page]);

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const response = await adminService.getCompanies({ page: pagination.page, size: pagination.size });
      setCompanies(response.data.content);
      setPagination(prev => ({
        ...prev,
        totalElements: response.data.totalElements,
      }));
    } catch (error) {
      toast.error('Failed to load companies');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }));
  };

  const handleToggleVerification = async (company) => {
    setTogglingId(company.id);
    try {
      await adminService.toggleCompanyVerification(company.id);
      toast.success(`Company ${company.verified ? 'unverified' : 'verified'}`);
      fetchCompanies();
    } catch (error) {
      toast.error('Failed to update verification');
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (companyId) => {
    if (!window.confirm('Are you sure you want to delete this company?')) return;
    try {
      await adminService.deleteCompany(companyId);
      toast.success('Company deleted');
      fetchCompanies();
    } catch (error) {
      toast.error('Failed to delete company');
    }
  };

  if (loading) return <div className="loading">Loading companies...</div>;

  return (
    <div className="admin-companies">
      <div className="page-header">
        <h1>Company Management</h1>
      </div>

      {companies.length === 0 ? (
        <div className="empty-state">
          <h3>No companies found</h3>
        </div>
      ) : (
        <>
          <div className="companies-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Location</th>
                  <th>Verification</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((company) => (
                  <tr key={company.id}>
                    <td>
                      <div className="company-info">
                        {company.logoUrl && <img src={company.logoUrl} alt={company.name} className="company-logo-small" />}
                        <h4>{company.name}</h4>
                      </div>
                    </td>
                    <td>{company.email}</td>
                    <td>{company.location}</td>
                    <td>
                      <span className={company.verified ? 'verified' : 'unverified'}>
                        {company.verified ? '✓ Verified' : 'Unverified'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleToggleVerification(company)}
                          disabled={togglingId === company.id}
                          className={`btn btn-sm ${company.verified ? 'btn-warning' : 'btn-success'}`}
                        >
                          {company.verified ? 'Unverify' : 'Verify'}
                        </button>
                        <button
                          onClick={() => handleDelete(company.id)}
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

export default AdminCompanies;