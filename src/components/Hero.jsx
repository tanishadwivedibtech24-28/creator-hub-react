import React from 'react';
import { FaPlay, FaCheckCircle, FaRocket, FaStar } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
          }}
        ></div>
        {/* Purple Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-800/90 to-purple-900/85"></div>
        {/* Pattern Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative w-full px-6 sm:px-8 lg:px-12 xl:px-16 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-8 animate-fade-in-up text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-5 py-2.5 rounded-full text-sm font-semibold border border-white/20 shadow-lg">
                <FaRocket className="text-white" />
                <span>Welcome to Creator Hub</span>
                <span className="bg-white text-primary-700 px-2 py-0.5 rounded-full text-xs font-bold">New</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold leading-tight text-white">
                Empower Your
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300">
                  Content Creation Journey
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-100 leading-relaxed">
                A unified AI-powered platform for scheduling, posting, and managing all your social channels. Save 60% time and grow your audience faster.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                  <span>Start Free Trial</span>
                  <FaRocket className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg">
                  <FaPlay className="text-sm" />
                  <span>Watch Demo</span>
                </button>
              </div>
              
              <div className="flex flex-wrap items-center gap-8 pt-6">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-300 text-lg" />
                    ))}
                  </div>
                  <span className="text-white font-semibold">5.0 Rating</span>
                </div>
                <div className="text-gray-100 flex items-center gap-2">
                  <FaCheckCircle className="text-green-300" />
                  <span className="font-semibold">1000+ Creators</span>
                </div>
                <div className="text-gray-100 flex items-center gap-2">
                  <FaCheckCircle className="text-green-300" />
                  <span className="font-semibold">60% Time Saved</span>
                </div>
              </div>
            </div>

            {/* Right Side - Feature Cards */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              {[
                { icon: '⚡', title: 'Quick Setup', desc: 'Get started in minutes with our intuitive dashboard' },
                { icon: '🤖', title: 'AI-Powered', desc: 'Smart automation tools that work for you 24/7' },
                { icon: '📊', title: 'Analytics', desc: 'Track your growth with real-time insights' },
              ].map((feature, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/20 group hover:bg-white/20 transform hover:translate-x-2">
                  <div className="flex items-start gap-4">
                    <div className="text-5xl">{feature.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-200">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
