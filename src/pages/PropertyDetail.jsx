import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkedAlt, FaCheckCircle, FaWhatsapp, FaArrowLeft, FaRulerCombined } from 'react-icons/fa';
import propertiesData from '../data/properties.json';

const PropertyDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  
  useEffect(() => {
    // In a real app, fetch from API. Here we find by ID.
    const found = propertiesData.find(p => p.id === parseInt(id));
    setProperty(found);
    window.scrollTo(0, 0);
  }, [id]);

  if (!property) {
    return (
      <div className="pt-32 pb-20 px-4 text-center min-h-screen flex items-center justify-center">
        <h2 className="text-2xl text-white">Loading property details...</h2>
      </div>
    );
  }

  const handleCallbackRequest = () => {
    const defaultMessage = `Hi, I am ${formData.name}. I am interested in ${property.title} at ${property.location}. Please call me at ${formData.phone}. ${formData.message ? `Additional note: ${formData.message}` : ''}`;
    // Use the standard SMS protocol
    window.location.href = `sms:+917013334906?body=${encodeURIComponent(defaultMessage)}`;
  };

  return (
    <div className="pt-24 pb-24 min-h-screen bg-onyx-950">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/properties" className="inline-flex items-center gap-2 text-gray-400 hover:text-gold-500 transition-colors mb-6">
          <FaArrowLeft /> Back to Properties
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content (Images & Details) */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative h-[300px] sm:h-[450px] md:h-[500px] rounded-2xl overflow-hidden border border-onyx-800"
            >
              <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-gold-500 text-onyx-950 text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                {property.status}
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                <div>
                  <div className="text-gold-500 font-medium mb-2">{property.type}</div>
                  <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">{property.title}</h1>
                  <p className="text-gray-400 flex items-center gap-2 text-lg">
                    <FaMapMarkedAlt className="text-onyx-600" /> {property.location}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-3xl font-display font-bold text-white mb-1">{property.price}</div>
                  <div className="text-gray-400 flex items-center sm:justify-end gap-2">
                    <FaRulerCombined className="text-gold-500" /> {property.area}
                  </div>
                </div>
              </div>
              
              <div className="border-t border-onyx-800 pt-6">
                <h2 className="text-2xl font-bold text-white mb-4">Property Description</h2>
                <p className="text-gray-300 leading-relaxed">{property.description}</p>
              </div>
              
              <div className="border-t border-onyx-800 pt-6 mt-6">
                <h2 className="text-2xl font-bold text-white mb-4">Amenities & Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-gray-300">
                      <FaCheckCircle className="text-gold-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Sidebar (Contact & Forms) */}
          <div className="lg:col-span-1 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-onyx-900 border border-onyx-800 rounded-2xl p-6 sm:p-8 sticky top-28"
            >
              <h3 className="text-2xl font-display font-bold text-white mb-2">Interested?</h3>
              <p className="text-gray-400 mb-6">Schedule a free site visit or request more details.</p>
              
              <form className="space-y-4 mb-6">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500" 
                    required 
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500" 
                    required 
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Message (Optional)" 
                    rows="3" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500"
                  ></textarea>
                </div>
                <button 
                  type="button" 
                  onClick={handleCallbackRequest}
                  className="w-full btn-primary font-bold"
                >
                  Request Callback
                </button>
              </form>
              
              <div className="relative flex items-center py-2 mb-6">
                <div className="flex-grow border-t border-onyx-800"></div>
                <span className="flex-shrink-0 mx-4 text-gray-500 text-sm">OR</span>
                <div className="flex-grow border-t border-onyx-800"></div>
              </div>
              
              <a 
                href={`https://wa.me/917013334906?text=I'm interested in ${property.title} located at ${property.location}.`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-md transition-colors font-bold"
              >
                <FaWhatsapp size={20} /> Chat on WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
