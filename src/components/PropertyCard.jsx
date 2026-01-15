import React from 'react';
import { Link } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt } from 'react-icons/fa';

const PropertyCard = ({ property }) => {
  const formatPrice = (price) => {
    if (property.type === 'Rent') {
      return `$${price.toLocaleString()}/mo`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <Link
      to={`/properties/${property.id}`}
      className="group block overflow-hidden rounded-2xl border border-white/5 bg-slate-900/60 shadow-soft-xl backdrop-blur-xl transition hover:border-primary-500/30 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              property.type === 'Sale'
                ? 'bg-emerald-500/90 text-white'
                : 'bg-blue-500/90 text-white'
            }`}
          >
            {property.type}
          </span>
          {property.status && (
            <span className="rounded-full bg-primary-500/90 px-3 py-1 text-xs font-semibold text-white">
              {property.status}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-2xl font-bold text-white">
            {formatPrice(property.price)}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="mb-2 text-lg font-semibold text-slate-50 line-clamp-1 group-hover:text-primary-400 transition">
          {property.title}
        </h3>
        
        <div className="mb-4 flex items-center gap-2 text-sm text-slate-400">
          <FaMapMarkerAlt className="h-4 w-4 text-primary-500" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 border-t border-white/5 pt-4">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <FaBed className="h-4 w-4 text-primary-500" />
            <span>{property.beds}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <FaBath className="h-4 w-4 text-primary-500" />
            <span>{property.baths}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <FaRulerCombined className="h-4 w-4 text-primary-500" />
            <span>{property.areaSqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
