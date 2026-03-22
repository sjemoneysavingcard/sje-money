import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Target, Eye, Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const About = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            About SJE Money Saving Card
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Your trusted partner in navigating the complexities of government and legal documentation since our inception.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                title="Who We Are" 
                subtitle="SJE Money Saving Card is a leading document service provider and consultancy firm based in Mira Road, Mumbai."
                centered={false}
              />
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  We specialize in simplifying the process of obtaining essential government documents for individuals and businesses. Our team of experts understands the nuances of legal requirements and works tirelessly to ensure our clients receive fast, accurate, and hassle-free services.
                </p>
                <p>
                  Whether you are an individual looking for a PAN card or a business owner needing a Gumasta license, we provide personalized attention to every case. Our goal is to be the bridge between you and the government authorities, making documentation a seamless experience.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="bg-brand-blue/5 p-6 rounded-2xl">
                    <h4 className="text-3xl font-bold text-brand-blue mb-1">10+</h4>
                    <p className="text-sm font-semibold text-brand-gold uppercase tracking-wider">Years Experience</p>
                  </div>
                  <div className="bg-brand-blue/5 p-6 rounded-2xl">
                    <h4 className="text-3xl font-bold text-brand-blue mb-1">5000+</h4>
                    <p className="text-sm font-semibold text-brand-gold uppercase tracking-wider">Documents Processed</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://picsum.photos/seed/consultant/800/1000" 
                alt="Our Team" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-gold p-8 rounded-2xl text-white shadow-xl max-w-[200px]">
                <Award size={40} className="mb-4" />
                <p className="font-bold">Certified & Trusted Consultant</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 rounded-3xl shadow-lg border-t-8 border-brand-blue"
            >
              <div className="bg-brand-blue/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Target className="text-brand-blue" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-brand-blue">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower individuals and businesses by providing accessible, transparent, and efficient document services. We strive to eliminate the stress associated with government paperwork through expert guidance and technology-driven solutions.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-12 rounded-3xl shadow-lg border-t-8 border-brand-gold"
            >
              <div className="bg-brand-gold/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Eye className="text-brand-gold" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-6 text-brand-blue">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the most trusted and preferred document service provider in India, known for our integrity, speed, and customer-centric approach. We envision a future where every citizen can access government services with complete ease and confidence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
