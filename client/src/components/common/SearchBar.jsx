import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.append('search', keyword);
    if (location) params.append('location', location);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="bg-white p-2 rounded-xl shadow-soft-lg flex flex-col sm:flex-row gap-2 w-full border border-gray-100">
      <div className="flex-1 flex items-center px-4 py-3 sm:border-r border-gray-100 transition-colors focus-within:bg-gray-50 rounded-lg sm:rounded-none sm:rounded-l-lg">
        <Search className="text-primary-400 mr-3" size={22} />
        <input
          type="text"
          placeholder="Job title, keywords, or company"
          className="w-full focus:outline-none text-gray-800 bg-transparent placeholder-gray-400 font-medium text-base"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <div className="flex-1 flex items-center px-4 py-3 transition-colors focus-within:bg-gray-50 rounded-lg sm:rounded-none">
        <MapPin className="text-primary-400 mr-3" size={22} />
        <input
          type="text"
          placeholder="City, state, or 'Remote'"
          className="w-full focus:outline-none text-gray-800 bg-transparent placeholder-gray-400 font-medium text-base"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <button type="submit" className="btn-primary py-3 px-10 rounded-lg font-bold text-base shadow-md">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
