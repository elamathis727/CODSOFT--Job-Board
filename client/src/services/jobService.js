import api from './api';

export const jobService = {
  getJobs: (params) => api.get('/jobs', { params }).then(res => res.data),
  getFeaturedJobs: () => api.get('/jobs/featured').then(res => res.data),
  getJobById: (id) => api.get(`/jobs/${id}`).then(res => res.data),
  createJob: (data) => api.post('/jobs', data).then(res => res.data),
  updateJob: (id, data) => api.put(`/jobs/${id}`, data).then(res => res.data),
  deleteJob: (id) => api.delete(`/jobs/${id}`).then(res => res.data),
};
