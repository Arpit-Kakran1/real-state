import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaHome, FaChartLine, FaUsers } from 'react-icons/fa';
import { properties } from '../data/properties';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [propertiesList] = useState(properties);

  const handleLogout = () => {
    localStorage.removeItem('role');
    navigate('/');
  };

  const handleAddProperty = () => {
    alert('Add Property functionality - to be implemented with backend');
  };

  const handleEdit = (id) => {
    alert(`Edit property ${id} - to be implemented with backend`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      alert(`Delete property ${id} - to be implemented with backend`);
    }
  };

  const totalProperties = propertiesList.length;
  const activeListings = propertiesList.filter(p => p.status === 'Active').length;
  const totalLeads = 42; // Dummy data

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">Admin Dashboard</h1>
            <p className="mt-2 text-slate-400">Manage your properties and listings</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAddProperty}
              className="btn-primary inline-flex items-center gap-2"
            >
              <FaPlus className="h-4 w-4" />
              Add Property
            </button>
            <button
              onClick={handleLogout}
              className="btn-outline-light"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="card-glass p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Properties</p>
                <p className="mt-2 text-3xl font-bold text-white">{totalProperties}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/20">
                <FaHome className="h-6 w-6 text-primary-400" />
              </div>
            </div>
          </div>

          <div className="card-glass p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Active Listings</p>
                <p className="mt-2 text-3xl font-bold text-white">{activeListings}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
                <FaChartLine className="h-6 w-6 text-emerald-400" />
              </div>
            </div>
          </div>

          <div className="card-glass p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Leads</p>
                <p className="mt-2 text-3xl font-bold text-white">{totalLeads}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                <FaUsers className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Properties Table */}
        <div className="card-glass overflow-hidden">
          <div className="border-b border-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">Properties Management</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Property
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {propertiesList.map((property) => (
                  <tr key={property.id} className="hover:bg-white/5 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                        <div>
                          <div className="font-medium text-white">{property.title}</div>
                          <div className="text-sm text-slate-400">
                            {property.beds} bed, {property.baths} bath
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">{property.location}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          property.type === 'Sale'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-blue-500/20 text-blue-300'
                        }`}
                      >
                        {property.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-white">
                      {property.type === 'Rent'
                        ? `$${property.price.toLocaleString()}/mo`
                        : `$${property.price.toLocaleString()}`}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-full bg-primary-500/20 px-3 py-1 text-xs font-semibold text-primary-300">
                        {property.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(property.id)}
                          className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-primary-400"
                          aria-label="Edit property"
                        >
                          <FaEdit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(property.id)}
                          className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-red-500/20 hover:text-red-400"
                          aria-label="Delete property"
                        >
                          <FaTrash className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
