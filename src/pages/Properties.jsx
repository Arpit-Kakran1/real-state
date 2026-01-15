import React, { useState, useMemo } from 'react';
import SearchFilterBar from '../components/SearchFilterBar';
import PropertyGrid from '../components/PropertyGrid';
import { properties } from '../data/properties';

const Properties = () => {
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    minPrice: '',
    maxPrice: ''
  });

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Location filter
      if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Type filter
      if (filters.type && property.type !== filters.type) {
        return false;
      }

      // Price filters
      if (filters.minPrice && property.price < Number(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice && property.price > Number(filters.maxPrice)) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            All Properties
          </h1>
          <p className="text-lg text-slate-400">
            Browse our complete collection of premium properties
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <SearchFilterBar onFilterChange={setFilters} />
        </div>

        {/* Results Count */}
        <div className="mb-6 text-sm text-slate-400">
          Showing {filteredProperties.length} of {properties.length} properties
        </div>

        {/* Properties Grid */}
        <PropertyGrid properties={filteredProperties} />
      </div>
    </div>
  );
};

export default Properties;
