import React from 'react';
import { Link } from 'react-router-dom';
import { FaAward, FaUsers, FaHome, FaHandshake } from 'react-icons/fa';

const About = () => {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            About Vibe Estates
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            Your trusted partner in premium real estate for over 15 years
          </p>
        </div>

        {/* Story Section */}
        <div className="card-glass mb-16 p-8 sm:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-white">Our Story</h2>
              <p className="mb-4 leading-relaxed text-slate-300">
                Founded in 2009, Vibe Estates has been at the forefront of the real estate industry,
                helping thousands of clients find their dream properties. We specialize in premium
                residential and commercial properties, offering personalized service and expert guidance.
              </p>
              <p className="leading-relaxed text-slate-300">
                Our team of experienced professionals is dedicated to making your property journey
                smooth and successful. We combine market expertise with cutting-edge technology to
                deliver exceptional results.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="aspect-square w-full max-w-md rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 p-8 flex items-center justify-center">
                <FaHome className="h-32 w-32 text-primary-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-white">Our Values</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="card-glass p-6 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/20">
                <FaAward className="h-8 w-8 text-primary-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">Excellence</h3>
              <p className="text-sm text-slate-400">
                We strive for excellence in every transaction and interaction
              </p>
            </div>
            <div className="card-glass p-6 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/20">
                <FaUsers className="h-8 w-8 text-primary-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">Client Focus</h3>
              <p className="text-sm text-slate-400">
                Your needs and goals are at the center of everything we do
              </p>
            </div>
            <div className="card-glass p-6 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/20">
                <FaHandshake className="h-8 w-8 text-primary-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">Integrity</h3>
              <p className="text-sm text-slate-400">
                Honest, transparent, and ethical in all our business practices
              </p>
            </div>
            <div className="card-glass p-6 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/20">
                <FaHome className="h-8 w-8 text-primary-400" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">Innovation</h3>
              <p className="text-sm text-slate-400">
                Leveraging technology to enhance your property search experience
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="card-glass p-8 sm:p-12">
          <h2 className="mb-8 text-center text-3xl font-bold text-white">Our Achievements</h2>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary-400">500+</div>
              <div className="text-sm text-slate-400">Properties Listed</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary-400">1000+</div>
              <div className="text-sm text-slate-400">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary-400">15+</div>
              <div className="text-sm text-slate-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary-400">50+</div>
              <div className="text-sm text-slate-400">Cities Covered</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">Ready to Get Started?</h2>
          <p className="mb-8 text-slate-400">
            Let us help you find your perfect property today
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/properties" className="btn-primary">
              Browse Properties
            </Link>
            <Link to="/contact" className="btn-outline-light">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
