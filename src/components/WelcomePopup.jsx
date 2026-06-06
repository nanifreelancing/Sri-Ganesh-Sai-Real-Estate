import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaWhatsapp } from 'react-icons/fa';

const WelcomePopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: 'Residential Plots'
  });

  useEffect(() => {
    // Check if popup has been shown in this session
    const hasShown = sessionStorage.getItem('enquiryPopupShown');
    
    if (!hasShown) {
      // Show popup after 3 seconds of landing on the site
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('enquiryPopupShown', 'true');
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct WhatsApp message
    const message = `Hello! I am ${formData.name}. I am interested in ${formData.interest}. Please contact me at ${formData.phone}.`;
    const whatsappUrl = `https://wa.me/917013334906?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Close the popup
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-onyx-950/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-onyx-900 border border-gold-500/30 rounded-2xl shadow-2xl shadow-gold-500/10 w-full max-w-md overflow-hidden relative"
          >
            {/* Close Button */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
            >
              <FaTimes size={20} />
            </button>
            
            {/* Header */}
            <div className="bg-gradient-to-r from-onyx-950 to-onyx-900 p-6 border-b border-onyx-800">
              <h2 className="text-2xl font-display font-bold text-white mb-1">
                Find Your <span className="text-gold-500">Dream Property</span>
              </h2>
              <p className="text-gray-400 text-sm">
                Drop your details below and we'll reach out to you immediately!
              </p>
            </div>
            
            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label htmlFor="popup-name" className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                <input 
                  type="text" 
                  id="popup-name" 
                  name="name" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors" 
                  placeholder="Enter your name" 
                />
              </div>
              
              <div>
                <label htmlFor="popup-phone" className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  id="popup-phone" 
                  name="phone" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors" 
                  placeholder="+91 00000 00000" 
                />
              </div>
              
              <div>
                <label htmlFor="popup-interest" className="block text-sm font-medium text-gray-300 mb-1">I am looking for</label>
                <select 
                  id="popup-interest" 
                  name="interest" 
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none"
                >
                  <option value="Residential Plots">Residential Plots</option>
                  <option value="Commercial Lands">Commercial Lands</option>
                  <option value="Agricultural Lands">Agricultural Lands</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors mt-2"
              >
                <FaWhatsapp size={20} />
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default WelcomePopup;
