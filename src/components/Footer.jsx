import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt, FaRocket } from 'react-icons/fa';

const Footer = () => {
  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Problem Statement', href: '#problem' },
      { name: 'Our Solution', href: '#solution' },
      { name: 'Pricing', href: '#market' },
    ],
    company: [
      { name: 'About Us', href: '#team' },
      { name: 'Our Team', href: '#team' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    resources: [
      { name: 'Blog', href: '#' },
      { name: 'Documentation', href: '#' },
      { name: 'Help Center', href: '#' },
      { name: 'API Reference', href: '#' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: <FaFacebookF />, href: '#', name: 'Facebook' },
    { icon: <FaTwitter />, href: '#', name: 'Twitter' },
    { icon: <FaInstagram />, href: '#', name: 'Instagram' },
    { icon: <FaLinkedinIn />, href: '#', name: 'LinkedIn' },
    { icon: <FaGithub />, href: '#', name: 'GitHub' },
  ];

  return (
    <footer className="bg-gray-900 text-white w-full">
      <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-gradient-purple p-2 rounded-lg">
                <FaRocket className="text-white text-2xl" />
              </div>
              <span className="text-2xl font-bold font-display">
                Creator<span className="text-gradient">Hub</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering content creators with AI-powered tools and automation to grow their digital presence and save time.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-purple transition-all duration-300 transform hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-white">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-12 pb-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-start space-x-3">
              <FaMapMarkerAlt className="text-primary-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold mb-1 text-white">Address</h4>
                <p className="text-gray-400 text-sm">
                  IIIT Delhi, Okhla Phase III<br />
                  New Delhi, India - 110020
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <FaPhone className="text-primary-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold mb-1 text-white">Phone</h4>
                <p className="text-gray-400 text-sm">+91 9876543210</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <FaEnvelope className="text-primary-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold mb-1 text-white">Email</h4>
                <p className="text-gray-400 text-sm">team@cryptocoders.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2025 Creator Hub by <span className="text-primary-400 font-semibold">CryptoCoders</span>. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Made with ❤️ in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
