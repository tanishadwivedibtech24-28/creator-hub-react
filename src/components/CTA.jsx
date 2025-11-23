import React from 'react';
import { FaArrowRight, FaRocket } from 'react-icons/fa';

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 relative overflow-hidden w-full">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse-slow -top-48 -right-48"></div>
        <div className="absolute w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-pulse-slow bottom-48 -left-48"></div>
      </div>

      <div className="relative w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center text-white text-3xl border border-white/30 shadow-lg">
              <FaRocket />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6 leading-tight">
            Ready to Transform Your
            <span className="block mt-2">
              Content Creation Journey?
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed">
            Join thousands of creators who are saving time and growing their audience with Creator Hub. Start your free trial today.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <button className="group bg-white text-primary-700 px-10 py-5 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3">
              <span>Start Free Trial</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white px-10 py-5 rounded-full font-bold text-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300">
              Schedule a Demo
            </button>
          </div>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-8 text-white">
            {[
              '✓ No credit card required',
              '✓ 14-day free trial',
              '✓ Cancel anytime',
              '✓ Full feature access',
            ].map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20">
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-12 border-t border-white/20">
            <p className="text-purple-200 text-sm mb-8">TRUSTED BY CREATORS ACROSS INDIA</p>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">150M+</h3>
                <p className="text-purple-200 text-sm">Potential Creators</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">60%</h3>
                <p className="text-purple-200 text-sm">Time Saved</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">$250B</h3>
                <p className="text-purple-200 text-sm">Market Opportunity</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Shape */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path fill="#ffffff" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,101.3C1248,85,1344,75,1392,69.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default CTA;
