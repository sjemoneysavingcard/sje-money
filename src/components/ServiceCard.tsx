import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  // @ts-ignore
  const IconComponent = Icons[service.icon] || Icons.FileText;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass-card p-8 rounded-2xl hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-brand-gold"
    >
      <div className="bg-brand-blue/5 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
        <IconComponent size={28} className="text-brand-blue group-hover:text-white" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-brand-blue">{service.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {service.description}
      </p>
      <button className="text-brand-gold font-bold text-sm flex items-center space-x-1 hover:translate-x-1 transition-transform">
        <span>Learn More</span>
        <Icons.ChevronRight size={16} />
      </button>
    </motion.div>
  );
};

export default ServiceCard;
