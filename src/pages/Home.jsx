import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHome, FaMapMarkedAlt, FaTractor, FaBuilding, FaHandshake, FaFileSignature, FaShieldAlt } from 'react-icons/fa';
import propertiesData from '../data/properties.json';
import reviewsData from '../data/reviews.json';

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);

  useEffect(() => {
    // In a real app, this would be an API call. 
    // Here we filter the mock data.
    setFeaturedProperties(propertiesData.filter(p => p.featured).slice(0, 3));
  }, []);

  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '150+', label: 'Properties Available' },
    { number: '10+', label: 'Years of Trust' },
    { number: '100%', label: 'Transparency' },
  ];

  const categories = [
    { title: 'Residential Plots', icon: <FaHome size={32} />, link: '/properties?type=Residential' },
    { title: 'Commercial Lands', icon: <FaBuilding size={32} />, link: '/properties?type=Commercial' },
    { title: 'Agricultural Lands', icon: <FaTractor size={32} />, link: '/properties?type=Agricultural' },
    { title: 'Open Plots', icon: <FaMapMarkedAlt size={32} />, link: '/properties?type=Open' },
  ];

  return (
    <div className="bg-onyx-950">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-onyx-950/90 via-onyx-950/70 to-onyx-950 z-10"></div>
        <img 
          src="/assets/images/hero-bg.png" 
          alt="Premium Real Estate in Srikakulam" 
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
        />
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full border border-gold-500/30 bg-onyx-900/50 backdrop-blur-sm text-gold-500 text-sm font-medium"
          >
            Srikakulam's Most Trusted Real Estate Partner
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight"
          >
            Discover Premium Properties in <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">Laveru & Srikakulam</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto"
          >
            Your trusted gateway to secure investments. Explore DTCP approved layouts, fertile agricultural lands, and prime commercial plots.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link to="/properties" className="btn-primary text-lg px-8">Browse Properties</Link>
            <a href="https://wa.me/917013334906" className="btn-outline text-lg px-8">Book a Site Visit</a>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-20 z-30 px-4 max-w-7xl mx-auto">
        <div className="glass-card p-4 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-4xl font-display font-bold text-gold-500 mb-2">{stat.number}</div>
              <div className="text-gray-400 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Property Categories */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-white mb-4">Find Your Perfect Investment</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">We offer a wide range of property types to suit your investment goals and lifestyle needs.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => (
            <Link key={idx} to={category.link}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-onyx-900 border border-onyx-800 rounded-2xl p-8 text-center hover:border-gold-500/50 transition-all group"
              >
                <div className="text-gold-500 mb-6 flex justify-center group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-gold-500 transition-colors">{category.title}</h3>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-onyx-900 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold text-white mb-4">Featured Properties</h2>
              <p className="text-gray-400">Handpicked premium properties with high ROI potential.</p>
            </div>
            <Link to="/properties" className="text-gold-500 hover:text-gold-400 font-medium hidden sm:block">
              View All &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <motion.div 
                key={property.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-onyx-950 border border-onyx-800 rounded-2xl overflow-hidden group hover:border-gold-500/30 transition-colors"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-gold-500 text-onyx-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {property.status}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-onyx-950/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-display font-bold text-lg">
                    {property.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-gold-500 text-sm font-medium mb-2">{property.type}</div>
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{property.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 flex items-center gap-2">
                    <FaMapMarkedAlt className="text-onyx-600" /> {property.location}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {property.features.slice(0, 3).map((feature, i) => (
                      <span key={i} className="bg-onyx-900 border border-onyx-800 text-gray-300 text-xs px-2 py-1 rounded">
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
          <div className="mt-8 text-center sm:hidden">
            <Link to="/properties" className="btn-outline w-full">View All Properties</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold text-white mb-6">Why Choose Sri Ganesh Sai Real Estate?</h2>
            <p className="text-gray-400 mb-8 text-lg leading-relaxed">
              With deep roots in Srikakulam and Laveru, we don't just sell land; we build relationships. Our commitment to transparency, legal verification, and customer satisfaction sets us apart as the region's most trusted real estate agency.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 mt-1">
                  <FaShieldAlt size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">100% Clear Title & Verified</h4>
                  <p className="text-gray-400">Every property we list undergoes rigorous legal checks to ensure zero disputes and complete peace of mind.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 mt-1">
                  <FaHandshake size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">End-to-End Assistance</h4>
                  <p className="text-gray-400">From the first site visit to the final registration document, our team is with you every step of the way.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 mt-1">
                  <FaMapMarkedAlt size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Local Market Expertise</h4>
                  <p className="text-gray-400">Our deep understanding of upcoming government projects and highway expansions helps you secure high-ROI investments.</p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[350px] sm:h-[450px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-gold-500/10 border border-onyx-800"
          >
            <img 
              src="/assets/images/why-us.png" 
              alt="Trusted Real Estate Agent" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-transparent to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-onyx-900 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-4">What Our Clients Say</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">Real stories from people who trusted us with their real estate investments.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviewsData.map((review) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card p-6 text-left"
              >
                <div className="flex text-gold-500 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{review.text}"</p>
                <div>
                  <h5 className="font-bold text-white">{review.name}</h5>
                  <p className="text-gold-500 text-sm">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold-500/10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 glass-card p-6 sm:p-12">
          <h2 className="text-4xl font-display font-bold text-white mb-6">Ready to Make Your Investment?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Schedule a free site visit today. We provide transportation from Srikakulam town to our premium layouts.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://wa.me/917013334906" className="btn-primary text-lg">Book Site Visit via WhatsApp</a>
            <a href="tel:+917013334906" className="btn-outline text-lg bg-onyx-950">Call Our Experts</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
