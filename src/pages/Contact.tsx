import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import SectionHeading from '../components/SectionHeading';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to a backend
    alert('Thank you for your inquiry! We will get back to you shortly.');
    setFormState({ name: '', email: '', phone: '', service: '', message: '' });
  };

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
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Have questions? We're here to help. Reach out to us for any document-related queries.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                title="Get In Touch" 
                subtitle="Visit our office or reach out via phone/email. We are always ready to assist you."
                centered={false}
              />
              
              <div className="space-y-8 mt-12">
                <div className="flex items-start space-x-6">
                  <div className="bg-brand-blue/5 p-4 rounded-2xl text-brand-blue">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-blue mb-2">Our Office</h4>
                    <p className="text-gray-600 leading-relaxed max-w-xs">
                      {CONTACT_INFO.address}
                    </p>
                    <a 
                      href={CONTACT_INFO.mapUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-brand-gold font-bold text-sm mt-3 inline-block hover:underline"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-brand-blue/5 p-4 rounded-2xl text-brand-blue">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-blue mb-2">Call Us</h4>
                    <p className="text-gray-600">Mobile: {CONTACT_INFO.phone}</p>
                    <p className="text-gray-600">WhatsApp: {CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-brand-blue/5 p-4 rounded-2xl text-brand-blue">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-blue mb-2">Email Us</h4>
                    <p className="text-gray-600">{CONTACT_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-brand-blue/5 p-4 rounded-2xl text-brand-blue">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-brand-blue mb-2">Working Hours</h4>
                    <p className="text-gray-600">Monday - Saturday: 10:00 AM - 8:00 PM</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-brand-gold rounded-3xl text-white flex items-center justify-between">
                <div>
                  <h4 className="text-2xl font-bold mb-2">Need Help Fast?</h4>
                  <p className="opacity-90">Chat with us on WhatsApp for instant support.</p>
                </div>
                <a 
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-brand-gold p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                  <MessageCircle size={32} fill="currentColor" />
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-light p-10 rounded-3xl shadow-xl border border-gray-100"
            >
              <h3 className="text-3xl font-bold text-brand-blue mb-8">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-blue">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                      placeholder="9876543210"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue">Service Interested In</label>
                  <select 
                    value={formState.service}
                    onChange={(e) => setFormState({...formState, service: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all bg-white"
                  >
                    <option value="">Select a Service</option>
                    <option value="pan">PAN Card</option>
                    <option value="udyam">Udyam Registration</option>
                    <option value="gumasta">Gumasta License</option>
                    <option value="fssai">FSSAI Food License</option>
                    <option value="other">Other Services</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-brand-blue">Your Message</label>
                  <textarea 
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full flex items-center justify-center space-x-2 py-4">
                  <span>Send Message</span>
                  <Send size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[450px] w-full bg-gray-200 grayscale hover:grayscale-0 transition-all duration-500">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.195286695286!2d72.8552866!3d19.2852866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b1e000000001%3A0x0!2zMTnCsDE3JzA3LjAiTiA3MsKwNTEnMTkuMCJF!5e0!3m2!1sen!2sin!4v1647950000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          title="Office Location"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
