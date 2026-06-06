import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const accessKey = "YOUR_WEB3FORMS_ACCESS_KEY_HERE"; // Placeholder for user to fill later

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold text-white mb-4"
        >
          Get in Touch
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Whether you're looking to buy, sell, or invest, our team is here to guide you every step of the way.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-8"
        >
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-300">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 flex-shrink-0 border border-onyx-800">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Our Office</h4>
                  <p>6MPW+R5 Laveru,<br />Andhra Pradesh 532407</p>
                </div>
              </li>
              <li className="flex items-start gap-4 text-gray-300">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 flex-shrink-0 border border-onyx-800">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Phone Number</h4>
                  <a href="tel:+917013334906" className="hover:text-gold-500 transition-colors">+91 70133 34906</a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-gray-300">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 flex-shrink-0 border border-onyx-800">
                  <FaWhatsapp size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">WhatsApp</h4>
                  <a href="https://wa.me/917013334906" className="hover:text-gold-500 transition-colors">+91 70133 34906</a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-gray-300">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 flex-shrink-0 border border-onyx-800">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Email Address</h4>
                  <a href="mailto:info@sriganeshsai.com" className="hover:text-gold-500 transition-colors">info@sriganeshsai.com</a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-gray-300">
                <div className="bg-onyx-900 p-3 rounded-xl text-gold-500 flex-shrink-0 border border-onyx-800">
                  <FaClock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Business Hours</h4>
                  <p>Monday - Saturday: 9:00 AM - 7:00 PM<br />Sunday: Closed (Site visits by appointment)</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="glass-card p-4 h-64 overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15197.892429406085!2d83.565868!3d18.175132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3be12123f00001%3A0x8e833486c6b44a4!2sLaveru%2C%20Andhra%20Pradesh%20532407!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '0.5rem' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Location Laveru"
            ></iframe>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-onyx-900 border border-onyx-800 rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
              <input type="hidden" name="access_key" value={accessKey} />
              <input type="hidden" name="subject" value="New Inquiry from Sri Ganesh Sai Real Estate Website" />
              <input type="hidden" name="from_name" value="Website Lead" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                  <input type="text" id="name" name="name" required className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                  <input type="tel" id="phone" name="phone" required className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="+91 00000 00000" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address (Optional)</label>
                <input type="email" id="email" name="email" className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="john@example.com" />
              </div>
              
              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-gray-400 mb-2">I am interested in</label>
                <select id="interest" name="interest" className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors appearance-none">
                  <option value="Residential Plots">Residential Plots</option>
                  <option value="Commercial Lands">Commercial Lands</option>
                  <option value="Agricultural Lands">Agricultural Lands</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea id="message" name="message" rows="4" required className="w-full bg-onyx-950 border border-onyx-800 rounded-lg p-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="submit" className="w-full btn-primary py-4 font-bold text-lg">
                Send Message
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
