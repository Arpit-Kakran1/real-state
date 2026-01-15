import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-lg font-semibold text-white shadow-lg shadow-primary-600/40">
                VE
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-tight text-slate-50">
                  Vibe Estates
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                  Prime Real Estate
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400">
              Your trusted partner in finding premium properties. We connect you with exceptional homes and investment opportunities.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition hover:text-primary-500"
                aria-label="Facebook"
              >
                <FaFacebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition hover:text-primary-500"
                aria-label="Twitter"
              >
                <FaTwitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition hover:text-primary-500"
                aria-label="Instagram"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition hover:text-primary-500"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-slate-400 transition hover:text-slate-50">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" className="text-sm text-slate-400 transition hover:text-slate-50">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-slate-400 transition hover:text-slate-50">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-slate-400 transition hover:text-slate-50">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">
              Services
            </h3>
            <ul className="space-y-2">
              <li className="text-sm text-slate-400">Property Sales</li>
              <li className="text-sm text-slate-400">Property Rentals</li>
              <li className="text-sm text-slate-400">Investment Consulting</li>
              <li className="text-sm text-slate-400">Property Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-0.5 h-4 w-4 text-primary-500" />
                <span className="text-sm text-slate-400">
                  123 Real Estate Ave, Suite 100<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="h-4 w-4 text-primary-500" />
                <a href="tel:+1234567890" className="text-sm text-slate-400 transition hover:text-slate-50">
                  +1 (234) 567-8900
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="h-4 w-4 text-primary-500" />
                <a href="mailto:info@vibeestates.com" className="text-sm text-slate-400 transition hover:text-slate-50">
                  info@vibeestates.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-8">
          <p className="text-center text-sm text-slate-400">
            © {new Date().getFullYear()} Vibe Estates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
