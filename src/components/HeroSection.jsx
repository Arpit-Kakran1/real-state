import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0VjI2aDZ2NkgzNnpNMjQgMzRWMjZoNnY2SDI0eiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <div className="mb-6 inline-block rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-1.5 text-xs font-medium text-primary-300 shadow-sm shadow-primary-500/20">
          Premium Real Estate Solutions
        </div>
        
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Find Your Dream
          <span className="block bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Property Today
          </span>
        </h1>
        
        <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl">
          Discover exceptional homes and investment opportunities. We connect you with premium properties that match your lifestyle and aspirations.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/properties"
            className="btn-primary inline-flex items-center gap-2"
          >
            <FaSearch className="h-4 w-4" />
            Explore Properties
          </Link>
          <Link
            to="/contact"
            className="btn-outline-light"
          >
            Get In Touch
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div className="card-glass p-6">
            <div className="mb-2 text-3xl font-bold text-primary-400">500+</div>
            <div className="text-sm text-slate-400">Properties Listed</div>
          </div>
          <div className="card-glass p-6">
            <div className="mb-2 text-3xl font-bold text-primary-400">1000+</div>
            <div className="text-sm text-slate-400">Happy Clients</div>
          </div>
          <div className="card-glass p-6">
            <div className="mb-2 text-3xl font-bold text-primary-400">15+</div>
            <div className="text-sm text-slate-400">Years Experience</div>
          </div>
          <div className="card-glass p-6">
            <div className="mb-2 text-3xl font-bold text-primary-400">50+</div>
            <div className="text-sm text-slate-400">Cities Covered</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
