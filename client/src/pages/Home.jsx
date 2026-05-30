import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/common/SearchBar';
import JobCard from '../components/common/JobCard';
import { useFeaturedJobs } from '../hooks/useJobs';

const Home = () => {
  const { data: featuredJobs, isLoading } = useFeaturedJobs();

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* Premium Hero Section */}
      <div className="relative bg-primary-900 py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Subtle Gradient Mesh Background instead of Glassmorphism */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-700 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-primary-accent opacity-20 blur-3xl"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          <span className="inline-block py-1 px-3 rounded-full bg-primary-800/50 border border-primary-700 text-primary-100 text-sm font-semibold mb-6 shadow-sm">
            The #1 Professional Job Board
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight mb-6 leading-tight">
            Discover Your Next <span className="text-primary-accent">Career Move</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Connect with industry-leading companies and find opportunities that perfectly align with your professional goals.
          </p>
          <div className="w-full">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20 mb-16">
        <div className="bg-white rounded-xl shadow-soft-lg p-8 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100 text-center border border-gray-100">
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-display font-bold text-primary-800">10k+</p>
            <p className="text-sm text-gray-500 font-medium mt-2 uppercase tracking-wide">Active Jobs</p>
          </div>
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-display font-bold text-primary-800">500+</p>
            <p className="text-sm text-gray-500 font-medium mt-2 uppercase tracking-wide">Verified Companies</p>
          </div>
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-display font-bold text-primary-800">50k+</p>
            <p className="text-sm text-gray-500 font-medium mt-2 uppercase tracking-wide">Candidates Hired</p>
          </div>
        </div>
      </div>

      {/* Featured Jobs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold text-primary-900">Featured Opportunities</h2>
            <p className="text-gray-500 mt-2 text-lg">Hand-picked roles from top employers</p>
          </div>
          <Link to="/jobs" className="text-primary-accent hover:text-primary-600 font-semibold hidden sm:inline-flex items-center gap-1 transition-colors">
            Explore all jobs &rarr;
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-20 flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredJobs?.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
        
        <div className="mt-12 text-center sm:hidden">
          <Link to="/jobs" className="btn-secondary w-full py-3 text-lg">
            Explore all jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
