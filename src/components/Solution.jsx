import React from 'react';
import { FaCalendarCheck, FaRobot, FaChartPie, FaCogs, FaCheckCircle, FaClock, FaRocket, FaDollarSign, FaBrain, FaUsers } from 'react-icons/fa';

const Solution = () => {
  const keyFeatures = [
    {
      number: '01',
      icon: <FaCalendarCheck />,
      title: 'Unified Platform for Multi-Channel Management',
      description: 'Single unified platform for scheduling, posting, and managing all social channels simultaneously. Connect YouTube, Instagram, TikTok, Twitter, Facebook, and more from one dashboard.',
      benefits: [
        'Schedule posts across all platforms at once',
        'Consistent branding and messaging',
        'One-click posting to multiple channels',
        'Visual content calendar',
      ],
    },
    {
      number: '02',
      icon: <FaRobot />,
      title: 'AI Workspace for Content Creation',
      description: 'A single AI workspace that creates scripts, thumbnails, captions, and posts for all platforms. Save hours of creative work with intelligent automation.',
      benefits: [
        'AI-generated video scripts and blog posts',
        'Automated thumbnail generation',
        'Smart caption writing for each platform',
        'Content optimization suggestions',
      ],
    },
    {
      number: '03',
      icon: <FaChartPie />,
      title: 'Real-Time Analytics Dashboard',
      description: 'Real-time analytics dashboard aggregating all platform data into unified ROI tracking. Make data-driven decisions with comprehensive insights.',
      benefits: [
        'Cross-platform performance metrics',
        'Engagement rate tracking',
        'Audience growth analytics',
        'Revenue and ROI reports',
      ],
    },
    {
      number: '04',
      icon: <FaCogs />,
      title: 'Complete Workflow Automation',
      description: 'Complete workflow automation eliminating manual tasks and reducing after-hours work by 60%. Let the system handle the repetitive work.',
      benefits: [
        'Automated posting schedules',
        'Smart content recycling',
        'Automatic hashtag generation',
        'Response templates and auto-replies',
      ],
    },
  ];

  const benefits = [
    { icon: <FaClock />, title: '60% Time Savings', desc: 'Reduce after-hours work and spend more time on what matters - creating quality content.' },
    { icon: <FaRocket />, title: 'Increased Output', desc: 'Produce more content in less time with AI-powered tools and automation.' },
    { icon: <FaChartPie />, title: 'Better Engagement', desc: 'Use trending topics and optimized content to boost audience engagement.' },
    { icon: <FaDollarSign />, title: 'Revenue Growth', desc: 'Access monetization opportunities through our creator marketplace.' },
    { icon: <FaBrain />, title: 'Creative Freedom', desc: 'Focus on creativity while we handle the technical and administrative tasks.' },
    { icon: <FaUsers />, title: 'Community Access', desc: 'Connect with brands, writers, and other creators in our marketplace.' },
  ];

  return (
    <section id="solution" className="py-24 bg-gradient-to-b from-gray-50 to-white w-full">
      <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
            The Solution
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-display text-gradient">
            All-in-One Creator Platform
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Creator Hub brings everything you need into one powerful, intuitive platform
          </p>
        </div>

        {/* Solution Intro */}
        <div className="bg-white rounded-3xl p-12 shadow-card hover:shadow-card-hover transition-all duration-300 mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Transform Your Content Creation Workflow
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Creator Hub is designed to eliminate the chaos of managing multiple tools and platforms. Our unified solution combines scheduling, AI-powered content creation, analytics, and monetization - all in one place.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Single dashboard for all social channels', 'AI-powered content generation', 'Automated workflow and scheduling', 'Real-time analytics and insights'].map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <FaCheckCircle className="text-green-500 text-xl flex-shrink-0 mt-1" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-16 mb-20">
          {keyFeatures.map((feature, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-12 gap-8 items-start animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="lg:col-span-1 flex items-center justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {feature.number}
                </div>
              </div>

              <div className="lg:col-span-11 bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-primary-50 rounded-xl flex items-center justify-center text-primary-600 text-2xl flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {feature.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <FaCheckCircle className="text-primary-600 text-sm mt-1 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
              Benefits
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display text-gray-900">
              What You'll Achieve with Creator Hub
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 rounded-3xl p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Built with Modern Technology
          </h2>
          <p className="text-white/90 text-lg mb-12">
            Powered by cutting-edge AI and cloud infrastructure
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <FaBrain />, title: 'Machine Learning' },
              { icon: <FaRocket />, title: 'Cloud Infrastructure' },
              { icon: <FaCheckCircle />, title: 'Secure & Private' },
              { icon: <FaUsers />, title: 'Mobile Optimized' },
            ].map((tech, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-4xl mb-4 flex justify-center text-purple-300">
                  {tech.icon}
                </div>
                <h4 className="font-semibold">{tech.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
