import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { LoadingSpinner } from '../common';

interface SearchBarProps {
  onSearch: (keyword: string) => void;
  loading?: boolean;
  placeholder?: string;
}

const placeholders = ['rice', 'coca cola', 'whole milk', 'olive oil', 'pasta'];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  loading = false,
  placeholder = 'Search for products...',
}) => {
  const [keyword, setKeyword] = useState('');
  const [showPlaceholder, setShowPlaceholder] = useState(placeholder);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % placeholders.length;
      setShowPlaceholder(placeholders[currentIndex]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keyword.trim()) {
      onSearch(keyword.trim());
    }
  };

  const handleClear = () => {
    setKeyword('');
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div
        className={`
          relative flex items-center bg-white rounded-xl shadow-lg border-2 transition-all duration-200
          ${isFocused ? 'border-blue-500 shadow-xl ring-4 ring-blue-100' : 'border-slate-200 hover:border-slate-300'}
        `}
      >
        {/* Search Icon / Loading */}
        <div className="pl-5">
          {loading ? (
            <LoadingSpinner size="sm" />
          ) : (
            <Search className="w-6 h-6 text-slate-400" />
          )}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={showPlaceholder}
          className="flex-1 px-4 py-5 text-lg text-slate-900 placeholder-slate-400 bg-transparent focus:outline-none"
        />

        {/* Clear Button */}
        {keyword && (
          <button
            type="button"
            onClick={handleClear}
            className="p-2 mr-2 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Search Button */}
        <button
          type="submit"
          disabled={!keyword.trim() || loading}
          className="m-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;