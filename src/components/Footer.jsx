import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-onyx-900 border-t border-onyx-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold text-white mb-6">
              Sri Ganesh Sai <span className="text-gold-500">Real Estate</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner for premium residential, commercial, and agricultural properties in Laveru and Srikakulam.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-gold-500 transition-colors">Home</Link></li>
              <li><Link to="/properties" className="text-gray-400 hover:text-gold-500 transition-colors">Properties</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-gold-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Properties</h4>
            <ul className="space-y-4">
              <li><Link to="/properties?type=Residential" className="text-gray-400 hover:text-gold-500 transition-colors">Residential Plots</Link></li>
              <li><Link to="/properties?type=Commercial" className="text-gray-400 hover:text-gold-500 transition-colors">Commercial Lands</Link></li>
              <li><Link to="/properties?type=Agricultural" className="text-gray-400 hover:text-gold-500 transition-colors">Agricultural Lands</Link></li>
              <li><Link to="/properties?type=Farm" className="text-gray-400 hover:text-gold-500 transition-colors">Farm Lands</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <FaMapMarkerAlt className="text-gold-500 mt-1 flex-shrink-0" />
                <span>Laveru, Srikakulam District, Andhra Pradesh, India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <FaPhoneAlt className="text-gold-500 flex-shrink-0" />
                <a href="tel:+917013334906" className="hover:text-gold-500 transition-colors">+91 70133 34906</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <FaWhatsapp className="text-gold-500 flex-shrink-0" />
                <a href="https://wa.me/917013334906" className="hover:text-gold-500 transition-colors">+91 70133 34906</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <FaEnvelope className="text-gold-500 flex-shrink-0" />
                <a href="mailto:info@sriganeshsai.com" className="hover:text-gold-500 transition-colors">info@sriganeshsai.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-onyx-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Sri Ganesh Sai Real Estate. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="#" className="text-gray-500 hover:text-gold-500 text-sm">Privacy Policy</Link>
            <Link to="#" className="text-gray-500 hover:text-gold-500 text-sm">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
