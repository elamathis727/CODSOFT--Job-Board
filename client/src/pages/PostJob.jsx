import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const PostJob = () => {
  const [formData, setFormData] = useState({
    title: '', description: '', requirements: '', responsibilities: '',
    salaryMin: '', salaryMax: '', location: '', type: 'FULL_TIME', category: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const dataToSubmit = {
        ...formData,
        salaryMin: parseInt(formData.salaryMin) || null,
        salaryMax: parseInt(formData.salaryMax) || null,
        requirements: formData.requirements.split('\n').filter(r => r.trim()),
        responsibilities: formData.responsibilities.split('\n').filter(r => r.trim()),
      };

      await api.post('/jobs', dataToSubmit);
      navigate('/dashboard/employer');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Post a New Job</h1>
        
        {error && <div className="mb-4 text-red-500 bg-red-50 p-3 rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Job Title</label>
            <input type="text" name="title" required value={formData.title} onChange={handleChange} className="input-field mt-1" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Job Type</label>
              <select name="type" required value={formData.type} onChange={handleChange} className="input-field mt-1">
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="REMOTE">Remote</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <input type="text" name="category" required value={formData.category} onChange={handleChange} className="input-field mt-1" placeholder="e.g. Engineering" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input type="text" name="location" required value={formData.location} onChange={handleChange} className="input-field mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">Min Salary</label>
                <input type="number" name="salaryMin" value={formData.salaryMin} onChange={handleChange} className="input-field mt-1" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Max Salary</label>
                <input type="number" name="salaryMax" value={formData.salaryMax} onChange={handleChange} className="input-field mt-1" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" required rows="4" value={formData.description} onChange={handleChange} className="input-field mt-1" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Requirements (One per line)</label>
            <textarea name="requirements" rows="4" value={formData.requirements} onChange={handleChange} className="input-field mt-1" placeholder="- ReactJS&#10;- Node.js" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Responsibilities (One per line)</label>
            <textarea name="responsibilities" rows="4" value={formData.responsibilities} onChange={handleChange} className="input-field mt-1" />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn-primary py-2 px-6">Publish Job</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
