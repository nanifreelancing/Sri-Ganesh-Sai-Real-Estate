import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-onyx-950/90 backdrop-blur-md py-4 shadow-lg border-b border-onyx-800' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 z-50">
            <span className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              Sri Ganesh Sai <span className="text-gold-500">Real Estate</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                  location.pathname === link.path ? 'text-gold-500' : 'text-gray-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a href="tel:+917013334906" className="btn-primary py-2 px-4 text-sm">
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden z-50">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: '100vh', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden absolute top-0 left-0 w-full bg-onyx-950 overflow-hidden pt-24 px-4"
      >
        <div className="flex flex-col space-y-6 text-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-xl font-medium ${
                location.pathname === link.path ? 'text-gold-500' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a href="tel:+917013334906" className="btn-primary mx-auto mt-4 w-48">
            Call Now
          </a>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
