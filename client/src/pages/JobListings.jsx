import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useJobs } from '../hooks/useJobs';
import JobCard from '../components/common/JobCard';
import { Search } from 'lucide-react';

const JobListings = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const filters = {
    search: searchParams.get('search') || '',
    location: searchParams.get('location') || '',
    type: searchParams.get('type') || '',
    category: searchParams.get('category') || '',
  };

  const { data, isLoading } = useJobs(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    if (value) {
      searchParams.set(name, value);
    } else {
      searchParams.delete(name);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="label-text mb-1">Keywords</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                    <input 
                      type="text" 
                      name="search"
                      value={filters.search}
                      onChange={handleFilterChange}
                      className="input-field pl-9" 
                      placeholder="e.g. React"
                    />
                  </div>
                </div>

                <div>
                  <label className="label-text mb-1">Job Type</label>
                  <select name="type" value={filters.type} onChange={handleFilterChange} className="input-field">
                    <option value="">All Types</option>
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="CONTRACT">Contract</option>
                    <option value="REMOTE">Remote</option>
                  </select>
                </div>

                <div>
                  <label className="label-text mb-1">Category</label>
                  <select name="category" value={filters.category} onChange={handleFilterChange} className="input-field">
                    <option value="">All Categories</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Job Results */}
          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                {isLoading ? 'Searching...' : `${data?.total || 0} Jobs Found`}
              </h1>
            </div>

            {isLoading ? (
              <div className="text-center py-20">Loading jobs...</div>
            ) : (
              <div className="space-y-4">
                {data?.jobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
                {data?.jobs.length === 0 && (
                  <div className="bg-white p-10 text-center rounded-lg border border-gray-200">
                    <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobListings;
