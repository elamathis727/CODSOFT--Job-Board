import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useJobDetail } from '../hooks/useJobs';

const Apply = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: job, isLoading } = useJobDetail(id);
  
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) {
      setError('Please upload a resume');
      return;
    }

    setSubmitting(true);
    setError('');

    const formData = new FormData();
    formData.append('coverLetter', coverLetter);
    formData.append('resume', resume);

    try {
      await api.post(`/applications/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/dashboard/candidate');
    } catch (err) {
      setError(err.response?.data?.message || 'Application failed to submit.');
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Apply for {job?.title}</h1>
        <p className="text-gray-600 mb-6">{job?.employer?.companyName}</p>

        {error && <div className="mb-4 text-red-500 bg-red-50 p-3 rounded">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Resume (PDF, DOC, DOCX - Max 5MB)</label>
            <input 
              type="file" 
              accept=".pdf,.doc,.docx"
              onChange={(e) => setResume(e.target.files[0])}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cover Letter</label>
            <textarea 
              rows="6" 
              required
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              className="input-field"
              placeholder="Why are you a good fit for this role?"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            className={`w-full py-3 ${submitting ? 'bg-gray-400 cursor-not-allowed' : 'btn-primary'}`}
          >
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Apply;
