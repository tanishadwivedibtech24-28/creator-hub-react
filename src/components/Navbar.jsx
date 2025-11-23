import React, { useState } from 'react';
import { FaBars, FaTimes, FaTachometerAlt, FaRobot } from 'react-icons/fa';

const Navbar = ({ scrolled, onRegisterClick, isLoggedIn, onDashboardClick, onAIChatClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Team', href: '#team' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'AI Assistant', href: '#', isButton: true, onClick: onAIChatClick },
  ];

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-white/95 backdrop-blur-md shadow-md py-3'
      }`}
    >
      <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-20">
        <div className="flex justify-between items-center">
          {/* Left Side - Logo & Brand Name */}
          <div className="flex items-center space-x-3">
            <img 
              src="/logo.png" 
              alt="Creator Hub Logo" 
              className="h-12 w-12 object-contain"
            />
            <span className="text-2xl font-bold font-display text-gray-900 whitespace-nowrap">
              Creator Hub
            </span>
          </div>

          {/* Center - Navigation Links */}
          <div className="hidden lg:flex items-center justify-center flex-1 px-8">
            <div className="flex items-center space-x-2">
              {navLinks.map((link) => (
                link.isButton ? (
                  <button
                    key={link.name}
                    onClick={link.onClick}
                    className="flex items-center gap-2 text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg"
                  >
                    <FaRobot />
                    {link.name}
                  </button>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-base font-semibold text-gray-700 hover:text-primary-600 transition-colors duration-200 px-5 py-2.5 rounded-lg hover:bg-primary-50"
                  >
                    {link.name}
                  </a>
                )
              ))}
            </div>
          </div>

          {/* Right Side - Register/Dashboard Button */}
          <div className="hidden lg:block">
            {isLoggedIn ? (
              <button 
                onClick={onDashboardClick}
                className="flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
              >
                <FaTachometerAlt />
                Dashboard
              </button>
            ) : (
              <button 
                onClick={onRegisterClick}
                className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
              >
                Register Now
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg py-6 animate-fade-in-down border-t border-gray-100">
            <div className="flex flex-col space-y-2 px-6">
              {navLinks.map((link) => (
                link.isButton ? (
                  <button
                    key={link.name}
                    onClick={() => {
                      link.onClick();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 font-semibold transition-all duration-200 py-3 px-4 rounded-lg"
                  >
                    <FaRobot />
                    {link.name}
                  </button>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-700 hover:text-primary-600 hover:bg-primary-50 font-semibold transition-all duration-200 py-3 px-4 rounded-lg"
                  >
                    {link.name}
                  </a>
                )
              ))}
              {isLoggedIn ? (
                <button 
                  onClick={() => {
                    onDashboardClick();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 mt-4 w-full"
                >
                  <FaTachometerAlt />
                  Dashboard
                </button>
              ) : (
                <button 
                  onClick={() => {
                    onRegisterClick();
                    setMobileMenuOpen(false);
                  }}
                  className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 mt-4 w-full"
                >
                  Register Now
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
