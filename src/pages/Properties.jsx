import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { FaMapMarkedAlt, FaSearch, FaFilter } from 'react-icons/fa';
import propertiesData from '../data/properties.json';

const Properties = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'All';
  
  const [filterType, setFilterType] = useState(initialType);
  const [searchQuery, setSearchQuery] = useState('');

  const propertyTypes = ['All', 'Residential Plot', 'Commercial Property', 'Agricultural Land', 'Farm Land', 'Open Plot'];

  const filteredProperties = propertiesData.filter(property => {
    const matchesType = filterType === 'All' || property.type.includes(filterType) || (filterType === 'Open' && property.type === 'Open Plot');
    const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          property.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
        >
          Explore Properties
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Find the perfect investment opportunity in Srikakulam and surrounding areas.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="glass-card p-4 sm:p-6 mb-12">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-grow relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by location or property name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-onyx-950 border border-onyx-800 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold-500 transition-colors"
            />
          </div>
          <div className="flex-shrink-0 flex items-center gap-2 bg-onyx-950 border border-onyx-800 rounded-lg px-4 overflow-x-auto hide-scrollbar">
            <FaFilter className="text-gold-500 flex-shrink-0" />
            <select 
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setSearchParams(e.target.value === 'All' ? {} : { type: e.target.value });
              }}
              className="bg-transparent text-white py-3 pr-4 focus:outline-none appearance-none cursor-pointer min-w-[150px]"
            >
              {propertyTypes.map(type => (
                <option key={type} value={type} className="bg-onyx-900 text-white">{type}</option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Quick Filter Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {propertyTypes.map(type => (
            <button
              key={type}
              onClick={() => {
                setFilterType(type);
                setSearchParams(type === 'All' ? {} : { type: type });
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filterType === type 
                  ? 'bg-gold-500 text-onyx-950' 
                  : 'bg-onyx-900 text-gray-300 border border-onyx-800 hover:border-gold-500/50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Property Grid */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, idx) => (
            <motion.div 
              key={property.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-onyx-900 border border-onyx-800 rounded-2xl overflow-hidden group hover:border-gold-500/30 transition-colors flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden flex-shrink-0">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-gold-500 text-onyx-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {property.status}
                </div>
                <div className="absolute bottom-4 left-4 bg-onyx-950/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-display font-bold text-lg">
                  {property.price}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-gold-500 text-sm font-medium mb-2">{property.type}</div>
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{property.title}</h3>
                <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                  <FaMapMarkedAlt className="text-onyx-600 flex-shrink-0" /> <span className="truncate">{property.location}</span>
                </p>
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {property.features.slice(0, 3).map((feature, i) => (
                    <span key={i} className="bg-onyx-950 border border-onyx-800 text-gray-300 text-xs px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
                <Link to={`/property/${property.id}`} className="block w-full text-center py-3 border border-gold-500 text-gold-500 rounded hover:bg-gold-500 hover:text-onyx-950 transition-colors font-medium">
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-card">
          <h3 className="text-2xl font-bold text-white mb-2">No properties found</h3>
          <p className="text-gray-400">Try adjusting your search or filters.</p>
          <button 
            onClick={() => { setFilterType('All'); setSearchQuery(''); setSearchParams({}); }}
            className="mt-6 btn-outline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Properties;
