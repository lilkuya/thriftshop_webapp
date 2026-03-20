import React from 'react';

function FilterBar({ onFilterChange, onSortChange, activeFilters = [], activeSort = 'newest' }) {
  const categories = [
    { id: 'clothing', name: 'Clothing', count: 45 },
    { id: 'vintage', name: 'Vintage', count: 23 },
    { id: 'accessories', name: 'Accessories', count: 18 },
    { id: 'collectibles', name: 'Collectibles', count: 12 },
    { id: 'tech', name: 'Tech', count: 8 }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const handleCategoryToggle = (categoryId) => {
    const newFilters = activeFilters.includes(categoryId)
      ? activeFilters.filter(id => id !== categoryId)
      : [...activeFilters, categoryId];
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-gray-900 border-b border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-['Poppins'] font-medium text-gray-300 uppercase tracking-wide mr-4">
              Filter by:
            </span>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryToggle(category.id)}
                  className={`px-6 py-3 rounded-full text-sm font-['Poppins'] font-medium uppercase tracking-wide transition-all duration-300 transform hover:scale-105 ${
                    activeFilters.includes(category.id)
                      ? 'bg-[#39FF14] text-black shadow-2xl shadow-[#39FF14]/25'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700 hover:border-[#39FF14]/50'
                  }`}
                >
                  {category.name}
                  <span className="ml-2 text-xs opacity-75">({category.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-['Poppins'] font-medium text-gray-300 uppercase tracking-wide">
              Sort by:
            </span>
            <select
              value={activeSort}
              onChange={(e) => onSortChange(e.target.value)}
              className="px-6 py-3 bg-gray-800 border border-gray-700 rounded-full text-gray-300 text-sm font-['Poppins'] font-medium focus:outline-none focus:ring-2 focus:ring-[#39FF14] focus:border-[#39FF14] transition-all duration-300"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value} className="bg-gray-900 text-white">
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;