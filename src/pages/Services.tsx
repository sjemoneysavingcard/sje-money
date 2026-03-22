import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter } from 'lucide-react';
import { SERVICES } from '../constants';
import ServiceCard from '../components/ServiceCard';
import SectionHeading from '../components/SectionHeading';

const Services = () => {
  const [filter, setFilter] = useState<'all' | 'personal' | 'business'>('all');
  const [search, setSearch] = useState('');

  const filteredServices = SERVICES.filter(s => {
    const matchesFilter = filter === 'all' || s.category === filter;
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) || 
                          s.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Explore our comprehensive range of 25+ government and legal document services.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-brand-light min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0">
            <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200">
              <button 
                onClick={() => setFilter('all')}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${filter === 'all' ? 'bg-brand-blue text-white' : 'text-brand-blue hover:bg-gray-100'}`}
              >
                All Services
              </button>
              <button 
                onClick={() => setFilter('personal')}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${filter === 'personal' ? 'bg-brand-blue text-white' : 'text-brand-blue hover:bg-gray-100'}`}
              >
                Personal
              </button>
              <button 
                onClick={() => setFilter('business')}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${filter === 'business' ? 'bg-brand-blue text-white' : 'text-brand-blue hover:bg-gray-100'}`}
              >
                Business
              </button>
            </div>

            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search services..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none shadow-sm"
              />
            </div>
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <Search size={32} className="text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue mb-2">No services found</h3>
              <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
            </div>
          )}

          {/* Other Services Note */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-24 p-12 bg-brand-blue rounded-3xl text-white text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-brand-gold/5 pointer-events-none" />
            <h3 className="text-3xl font-bold mb-6">Need something else?</h3>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              We provide over 25+ other government document services not listed here. Contact us directly for any specific requirements.
            </p>
            <a href={`tel:${SERVICES[0].id}`} className="btn-gold inline-flex items-center space-x-2">
              <span>Inquire Now</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
