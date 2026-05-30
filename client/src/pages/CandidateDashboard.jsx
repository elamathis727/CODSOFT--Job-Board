import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { Link } from 'react-router-dom';

const CandidateDashboard = () => {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['candidateDashboard'],
    queryFn: () => api.get('/candidate/dashboard').then(res => res.data)
  });

  if (isLoading) return <div className="p-8 text-center">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Candidate Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile Info</h2>
            <p className="text-gray-600"><strong>Name:</strong> {profile?.firstName} {profile?.lastName}</p>
            <p className="text-gray-600 mt-2"><strong>Experience:</strong> {profile?.experienceLevel}</p>
            {profile?.resumeUrl && (
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-medium">
                View My Resume
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">My Applications</h2>
            </div>
            {profile?.applications.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {profile.applications.map(app => (
                  <li key={app.id} className="p-6 hover:bg-gray-50">
                    <div className="flex justify-between">
                      <div>
                        <Link to={`/jobs/${app.job.id}`} className="text-lg font-medium text-primary-600 hover:text-primary-700">
                          {app.job.title}
                        </Link>
                        <p className="text-sm text-gray-500 mt-1">{app.job.employer.companyName}</p>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${app.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' : app.status === 'REJECTED' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {app.status}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-6 text-center text-gray-500">You haven't applied to any jobs yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
