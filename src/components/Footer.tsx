import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-white p-2 rounded-lg">
                <FileText className="text-brand-blue w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-white">SJE</span>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-brand-gold">Money Saving Card</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner for all government and legal document services in Mira-Bhayandar. We simplify the complex for you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-gold transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-gold transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-brand-gold/30 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="hover:text-brand-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-brand-gold/30 pb-2 inline-block">Key Services</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">PAN Card Services</Link></li>
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">Udyam Registration</Link></li>
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">Gumasta License</Link></li>
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">FSSAI Food License</Link></li>
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">Passport Assistance</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-brand-gold/30 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-gold shrink-0 mt-1" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-brand-gold transition-colors">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-gold shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-brand-gold transition-colors">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} SJE Money Saving Card. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
