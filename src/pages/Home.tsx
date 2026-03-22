import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Clock, CheckCircle2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, TESTIMONIALS, CONTACT_INFO } from '../constants';
import ServiceCard from '../components/ServiceCard';
import SectionHeading from '../components/SectionHeading';

const Home = () => {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-brand-blue/5 via-white to-brand-gold/5">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-brand-blue rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-gold rounded-full blur-3xl animate-pulse delay-700" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-brand-blue/5 px-4 py-2 rounded-full mb-6">
                <ShieldCheck className="text-brand-gold w-5 h-5" />
                <span className="text-brand-blue font-bold text-sm uppercase tracking-wider">Trusted Document Consultant</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-brand-blue leading-tight mb-6">
                Your Trusted Partner for All <span className="text-brand-gold">Government Documents</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
                Simplify your legal and government documentation with SJE Money Saving Card. Fast, accurate, and affordable solutions for all your personal and business needs.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/services" className="btn-primary flex items-center justify-center space-x-2 text-lg py-4 px-8">
                  <span>Apply Now</span>
                  <ArrowRight size={20} />
                </Link>
                <Link to="/contact" className="btn-outline flex items-center justify-center space-x-2 text-lg py-4 px-8">
                  <span>Get Free Consultation</span>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center space-x-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      alt="User"
                      className="w-12 h-12 rounded-full border-4 border-white object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex text-brand-gold">
                    {[1, 2, 3, 4, 5].map((i) => <CheckCircle2 key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-bold text-brand-blue">1000+ Happy Clients</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/office/800/1000" 
                  alt="Documentation Service" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass-card p-6 rounded-2xl z-20 max-w-[240px]">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="bg-brand-gold p-3 rounded-xl text-white">
                    <Clock size={24} />
                  </div>
                  <h4 className="font-bold text-brand-blue">Fast Processing</h4>
                </div>
                <p className="text-xs text-gray-600">We prioritize your time with our streamlined documentation process.</p>
              </div>
              <div className="absolute -top-10 -right-10 bg-brand-blue p-8 rounded-2xl z-20 text-white shadow-xl">
                <p className="text-4xl font-bold mb-1">25+</p>
                <p className="text-sm opacity-80 uppercase tracking-widest font-semibold">Services Provided</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="Our Core Services" 
            subtitle="We provide a wide range of government and legal document services to help you navigate complex processes with ease."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/services" className="btn-outline inline-flex items-center space-x-2">
              <span>View All 25+ Services</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-blue text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/10 skew-x-12 transform translate-x-20" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading 
                title="Why Choose SJE Money Saving Card?" 
                subtitle="We are committed to providing the best documentation experience for our clients."
                centered={false}
                light={true}
              />
              <div className="space-y-8 mt-12">
                {[
                  { title: 'Fast & Hassle-Free Process', desc: 'We handle the paperwork so you can focus on what matters most.' },
                  { title: 'Expert Consultation', desc: 'Our experienced team provides guidance at every step of the process.' },
                  { title: 'Affordable Pricing', desc: 'Quality service at competitive rates with no hidden charges.' },
                  { title: 'One-Stop Solution', desc: 'From personal IDs to business licenses, we cover it all under one roof.' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="bg-brand-gold p-1 rounded-full mt-1">
                      <CheckCircle2 size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-white/70">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://picsum.photos/seed/trust/800/600" 
                  alt="Trust" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -bottom-8 -right-8 bg-brand-gold p-10 rounded-full w-40 h-40 flex flex-col items-center justify-center text-center shadow-xl border-4 border-white">
                <span className="text-3xl font-bold">10+</span>
                <span className="text-[10px] uppercase font-bold">Years of Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="How It Works" 
            subtitle="Getting your documents ready is as simple as 1-2-3."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
            {[
              { step: '01', title: 'Consultation', desc: 'Contact us via phone or WhatsApp to discuss your document requirements.' },
              { step: '02', title: 'Submission', desc: 'Provide the necessary details and basic documents required for the process.' },
              { step: '03', title: 'Delivery', desc: 'We process your application and deliver the completed document to you.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center relative"
              >
                <div className="text-8xl font-bold text-brand-blue/5 absolute -top-10 left-1/2 -translate-x-1/2 z-0">
                  {item.step}
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-brand-blue text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-brand-blue">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="What Our Clients Say" 
            subtitle="We take pride in our service quality and customer satisfaction."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-2xl relative"
              >
                <div className="flex text-brand-gold mb-4">
                  {[...Array(t.rating)].map((_, i) => <CheckCircle2 key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-6">"{t.content}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-blue/10 rounded-full flex items-center justify-center text-brand-blue font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-blue">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-gold relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to get your documents sorted?</h2>
          <p className="text-xl text-white/90 mb-10">Don't let complex paperwork slow you down. Contact us today for expert assistance.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a href={`tel:${CONTACT_INFO.phone}`} className="bg-brand-blue text-white px-10 py-4 rounded-xl font-bold text-lg shadow-2xl hover:bg-brand-blue/90 transition-all flex items-center justify-center space-x-2">
              <Phone size={20} />
              <span>Call: {CONTACT_INFO.phone}</span>
            </a>
            <Link to="/contact" className="bg-white text-brand-gold px-10 py-4 rounded-xl font-bold text-lg shadow-2xl hover:bg-gray-50 transition-all">
              Get Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
