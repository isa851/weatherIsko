import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  onSearch: (location: string) => void;
  onGetLocation: () => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onGetLocation, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full px-4 py-3 pl-12 pr-20 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200"
          disabled={isLoading}
        />
        <Search className="absolute left-4 w-5 h-5 text-white/70" />
        <button
          type="button"
          onClick={onGetLocation}
          className="absolute right-12 p-1 text-white/70 hover:text-white transition-colors"
          disabled={isLoading}
          title="Use current location"
        >
          <MapPin className="w-5 h-5" />
        </button>
        <button
          type="submit"
          className="absolute right-2 px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 disabled:opacity-50"
          disabled={isLoading || !query.trim()}
        >
          <Search className="w-4 h-4 text-white" />
        </button>
      </form>
    </div>
  );
};