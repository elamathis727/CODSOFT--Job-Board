import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Building, ChevronRight } from 'lucide-react';
import { formatDistanceToNow } from '../utils/dateHelpers';

const JobCard = ({ job }) => {
  return (
    <Link to={`/jobs/${job.id}`} className="block group">
      <div className="card h-full p-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-5">
            <div className="flex gap-4 items-center">
              <div className="w-14 h-14 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden">
                {job.employer?.logo ? (
                  <img src={job.employer.logo} alt="logo" className="w-full h-full object-cover" />
                ) : (
                  <Building className="text-primary-400" size={24} />
                )}
              </div>
              <div>
                <p className="text-sm text-primary-600 font-semibold mb-1">{job.employer?.companyName}</p>
                <h3 className="text-lg font-display font-bold text-gray-900 group-hover:text-primary-accent transition-colors leading-tight">
                  {job.title}
                </h3>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-primary-50 text-primary-700 border border-primary-100">
              {job.type.replace('_', ' ')}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-200">
              {job.category}
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 text-sm text-gray-600 font-medium">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-gray-400" />
              <span className="truncate">{job.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign size={16} className="text-gray-400" />
              <span>{job.salaryMin ? `$${(job.salaryMin/1000).toFixed(0)}k - $${(job.salaryMax/1000).toFixed(0)}k` : 'Competitive'}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
            <Clock size={14} className="text-gray-400" />
            Posted {formatDistanceToNow(new Date(job.createdAt))}
          </div>
          <div className="text-primary-accent group-hover:translate-x-1 transition-transform">
            <ChevronRight size={20} />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
