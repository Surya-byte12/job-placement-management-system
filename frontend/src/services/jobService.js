import api from './api';

export const jobService = {
  getAll: (params) => api.get('/public/jobs', { params }),
  getById: (id) => api.get(`/public/jobs/${id}`),
  apply: (jobId, coverLetter) => api.post(`/student/jobs/${jobId}/apply`, { coverLetter }),
  save: (jobId) => api.post(`/student/jobs/${jobId}/save`),
  unsave: (jobId) => api.delete(`/student/jobs/${jobId}/save`),
};

export const studentService = {
  getProfile: () => api.get('/student/profile'),
  browseJobs: (params) => api.get('/student/jobs', { params }),
  saveJob: jobService.save,
  unsaveJob: jobService.unsave,
  getAllSkills: () => api.get('/student/skills'),
  updateProfile: (data) => api.put('/student/profile', data),
  addEducation: (data) => api.post('/student/education', data),
  updateEducation: (id, data) => api.put(`/student/education/${id}`, data),
  deleteEducation: (id) => api.delete(`/student/education/${id}`),
  addSkill: (data) => api.post('/student/skills', data),
  deleteSkill: (id) => api.delete(`/student/skills/${id}`),
  uploadResume: (resumeUrl) => api.post('/student/resume', null, { params: { resumeUrl } }),
  getSavedJobs: (params) => api.get('/student/jobs/saved', { params }),
  getApplications: (params) => api.get('/student/applications', { params }),
  withdrawApplication: (id) => api.put(`/student/applications/${id}/withdraw`),
};

export const recruiterService = {
  getProfile: () => api.get('/recruiter/profile'),
  getCompany: () => api.get('/recruiter/company'),
  updateCompany: (data) => api.put('/recruiter/company', data),
  createJob: (data) => api.post('/recruiter/jobs', data),
  getJobs: (params) => api.get('/recruiter/jobs', { params }),
  updateJob: (id, data) => api.put(`/recruiter/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/recruiter/jobs/${id}`),
  getApplications: (jobId, params) => api.get(`/recruiter/jobs/${jobId}/applications`, { params }),
  updateApplicationStatus: (applicationId, status, rejectionReason) =>
    api.put(`/recruiter/applications/${applicationId}/status`, null, { params: { status, rejectionReason } }),
  getStats: () => api.get('/recruiter/stats'),
};

export const adminService = {
  getUsers: (params) => api.get('/admin/users', { params }),
  getUser: (id) => api.get(`/admin/users/${id}`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  toggleUserStatus: (id) => api.put(`/admin/users/${id}/toggle-status`),
  getCompanies: (params) => api.get('/admin/companies', { params }),
  getCompany: (id) => api.get(`/admin/companies/${id}`),
  deleteCompany: (id) => api.delete(`/admin/companies/${id}`),
  toggleCompanyVerification: (id) => api.put(`/admin/companies/${id}/toggle-verification`),
  getJobs: (params) => api.get('/admin/jobs', { params }),
  getJob: (id) => api.get(`/admin/jobs/${id}`),
  deleteJob: (id) => api.delete(`/admin/jobs/${id}`),
  getStats: () => api.get('/admin/stats'),
};