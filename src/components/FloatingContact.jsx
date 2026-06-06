import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const FloatingContact = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 200 }}
        href="tel:+917013334906"
        className="bg-gold-500 text-onyx-950 p-4 rounded-full shadow-lg hover:bg-gold-400 transition-colors flex items-center justify-center group relative"
      >
        <FaPhoneAlt size={24} />
        <span className="absolute right-full mr-4 bg-onyx-900 text-white text-sm px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-onyx-800">
          Call Us
        </span>
      </motion.a>
      
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
        href="https://wa.me/917013334906"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20bd5a] transition-colors flex items-center justify-center group relative"
      >
        <FaWhatsapp size={28} />
        <span className="absolute right-full mr-4 bg-onyx-900 text-white text-sm px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-onyx-800">
          WhatsApp Us
        </span>
      </motion.a>
    </div>
  );
};

export default FloatingContact;
