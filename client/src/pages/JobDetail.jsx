import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useJobDetail } from '../hooks/useJobs';
import { Building, MapPin, DollarSign, Clock } from 'lucide-react';
import { formatDistanceToNow } from '../components/utils/dateHelpers';
import { useAuth } from '../hooks/useAuth';

const JobDetail = () => {
  const { id } = useParams();
  const { data: job, isLoading, error } = useJobDetail(id);
  const { user } = useAuth();

  if (isLoading) return <div className="text-center py-20">Loading...</div>;
  if (error || !job) return <div className="text-center py-20 text-red-500">Job not found</div>;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
          <div className="p-8 border-b border-gray-200 flex flex-col md:flex-row gap-6 items-start justify-between">
            <div className="flex gap-6">
              <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                {job.employer?.logo ? (
                  <img src={job.employer.logo} alt="logo" className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <Building size={32} className="text-gray-400" />
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                <p className="text-xl text-primary-600 font-medium mt-1">{job.employer?.companyName}</p>
                
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1"><MapPin size={16}/> {job.location}</span>
                  <span className="flex items-center gap-1"><DollarSign size={16}/> ${job.salaryMin/1000}k - ${job.salaryMax/1000}k</span>
                  <span className="flex items-center gap-1"><Clock size={16}/> {job.type.replace('_', ' ')}</span>
                </div>
              </div>
            </div>
            
            {user?.role !== 'EMPLOYER' && (
              <Link to={`/apply/${job.id}`} className="btn-primary py-3 px-8 text-lg w-full md:w-auto">
                Apply Now
              </Link>
            )}
          </div>
          
          <div className="p-8 space-y-8">
            <section>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h3>
              <div className="prose max-w-none text-gray-600 whitespace-pre-wrap">
                {job.description}
              </div>
            </section>

            {job.requirements && job.requirements.length > 0 && (
              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
                </ul>
              </section>
            )}

            {job.responsibilities && job.responsibilities.length > 0 && (
              <section>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Responsibilities</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  {job.responsibilities.map((res, i) => <li key={i}>{res}</li>)}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
