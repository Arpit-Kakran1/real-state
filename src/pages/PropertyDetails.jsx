import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa';
import ImageCarousel from '../components/ImageCarousel';
import { properties } from '../data/properties';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen bg-slate-950 pt-24 pb-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h1 className="mb-4 text-3xl font-bold text-white">Property Not Found</h1>
          <Link to="/properties" className="text-primary-400 hover:text-primary-300">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    if (property.type === 'Rent') {
      return `$${price.toLocaleString()}/mo`;
    }
    return `$${price.toLocaleString()}`;
  };

  const phoneNumber = '1234567890';
  const whatsappNumber = '1234567890';
  const message = encodeURIComponent(`Hello! I am interested in ${property.title}`);

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-sm text-slate-400 transition hover:text-slate-50"
        >
          ← Back to Properties
        </button>

        {/* Image Carousel */}
        <div className="mb-8">
          <ImageCarousel images={property.images || [property.image]} />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title and Price */}
            <div className="card-glass mb-6 p-6">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                    property.type === 'Sale'
                      ? 'bg-emerald-500/90 text-white'
                      : 'bg-blue-500/90 text-white'
                  }`}
                >
                  {property.type}
                </span>
                {property.status && (
                  <span className="rounded-full bg-primary-500/90 px-4 py-1.5 text-sm font-semibold text-white">
                    {property.status}
                  </span>
                )}
              </div>
              <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                {property.title}
              </h1>
              <div className="mb-4 flex items-center gap-2 text-lg text-slate-400">
                <FaMapMarkerAlt className="h-5 w-5 text-primary-500" />
                <span>{property.location}</span>
              </div>
              <div className="text-4xl font-bold text-primary-400">
                {formatPrice(property.price)}
              </div>
            </div>

            {/* Description */}
            <div className="card-glass mb-6 p-6">
              <h2 className="mb-4 text-xl font-semibold text-white">Description</h2>
              <p className="leading-relaxed text-slate-300">{property.description}</p>
            </div>

            {/* Property Features */}
            <div className="card-glass p-6">
              <h2 className="mb-4 text-xl font-semibold text-white">Property Details</h2>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/20">
                    <FaBed className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Bedrooms</div>
                    <div className="text-lg font-semibold text-white">{property.beds}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/20">
                    <FaBath className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Bathrooms</div>
                    <div className="text-lg font-semibold text-white">{property.baths}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/20">
                    <FaRulerCombined className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Area</div>
                    <div className="text-lg font-semibold text-white">
                      {property.areaSqft.toLocaleString()} sqft
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Contact Card */}
          <div className="lg:col-span-1">
            <div className="card-glass sticky top-24 p-6">
              <h3 className="mb-4 text-xl font-semibold text-white">Contact Agent</h3>
              <p className="mb-6 text-sm text-slate-400">
                Interested in this property? Get in touch with our agent for more information.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={handleCall}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-primary-700"
                >
                  <FaPhone className="h-4 w-4" />
                  Call Now
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#20BA5A]"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  WhatsApp
                </button>
              </div>

              <div className="mt-6 border-t border-white/5 pt-6">
                <div className="text-sm text-slate-400">
                  <div className="mb-2 font-medium text-slate-300">Office Hours</div>
                  <div>Mon - Fri: 9:00 AM - 6:00 PM</div>
                  <div>Sat: 10:00 AM - 4:00 PM</div>
                  <div>Sun: Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
