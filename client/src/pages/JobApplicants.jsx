import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  REVIEWED: 'bg-blue-100 text-blue-800',
  ACCEPTED: 'bg-green-100 text-green-800',
  REJECTED: 'bg-red-100 text-red-800',
};

const JobApplicants = () => {
  const { jobId } = useParams();
  const queryClient = useQueryClient();

  const { data: applicants, isLoading } = useQuery({
    queryKey: ['applicants', jobId],
    queryFn: () => api.get('/applications/job/' + jobId).then((res) => res.data),
  });

  const updateStatus = useMutation({
    mutationFn: (params) =>
      api.put('/applications/' + params.id + '/status', { status: params.status }),
    onSuccess: () => {
      queryClient.invalidateQueries(['applicants', jobId]);
    },
  });

  if (isLoading) {
    return (
      <div className="p-8 text-center">Loading applicants...</div>
    );
  }

  if (!applicants || applicants.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Link to="/dashboard/employer" className="text-sm text-gray-500 hover:text-gray-700">
          Back to Dashboard
        </Link>
        <div className="mt-8 bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500 text-lg">No applicants yet for this job.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/dashboard/employer" className="text-sm text-gray-500 hover:text-gray-700">
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">
          Applicants ({applicants.length})
        </h1>
      </div>
      <div className="space-y-4">
        {applicants.map((app) => {
          let resumeHref = null;
          if (app.resumeUrl) {
            if (app.resumeUrl.startsWith('http')) {
              resumeHref = app.resumeUrl;
            } else {
              resumeHref = 'http://localhost:5000' + app.resumeUrl;
            }
          }
          return (
            <div key={app.id} className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {app.candidate.firstName} {app.candidate.lastName}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Experience: {app.candidate.experienceLevel}
                  </p>
                  {app.candidate.skills && app.candidate.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {app.candidate.skills.map((skill) => (
                        <span key={skill} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-1">Cover Letter:</p>
                    <p className="text-sm text-gray-600 bg-gray-50 rounded p-3">
                      {app.coverLetter ? app.coverLetter : 'No cover letter provided.'}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 mt-3">
                    Applied: {new Date(app.appliedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-col gap-3" style={{ minWidth: '180px' }}>
                  <span className={'px-3 py-1 rounded-full text-xs font-semibold ' + (statusColors[app.status] || '')}>
                    {app.status}
                  </span>
                  {resumeHref && (
                    <a href={resumeHref} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                      Download Resume
                    </a>
                  )}
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Update Status:</label>
                    <select
                      value={app.status}
                      onChange={(e) => updateStatus.mutate({ id: app.id, status: e.target.value })}
                      className="w-full text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="REVIEWED">Reviewed</option>
                      <option value="ACCEPTED">Accepted</option>
                      <option value="REJECTED">Rejected</option>
                    </select>
                  </div>
                  {app.status === 'ACCEPTED' && (
                    <div className="bg-green-50 border border-green-200 rounded p-2 text-center">
                      <p className="text-xs text-green-700 font-medium">Candidate notified</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default JobApplicants;
