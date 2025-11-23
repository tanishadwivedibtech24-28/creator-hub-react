import React from 'react';
import { FaUsers, FaDollarSign, FaAd, FaHandshake, FaCrown, FaSeedling, FaVideo, FaBuilding, FaCheckCircle, FaChartLine } from 'react-icons/fa';

const Market = () => {
  const marketStats = [
    { icon: <FaUsers />, value: '150M+', label: 'Content Creators in India', trend: 'Growing rapidly' },
    { icon: <FaDollarSign />, value: '$250B+', label: 'Global Creator Economy', trend: 'By 2025' },
    { icon: <FaChartLine />, value: '35%', label: 'Annual Growth Rate', trend: 'Year over year' },
    { icon: <FaUsers />, value: '750M+', label: 'Social Media Users in India', trend: 'Massive audience' },
  ];

  const revenueStreams = [
    {
      icon: <FaDollarSign />,
      title: 'Creator Marketplace',
      description: 'A marketplace where script writers and creators can connect, and you earn a commission from each service.',
      tags: ['Commission-based', 'High volume'],
    },
    {
      icon: <FaAd />,
      title: 'Advertising Revenue',
      description: 'You can earn money by showing Google AdSense ads or sponsored ads on the website.',
      tags: ['Passive income', 'Scalable'],
    },
    {
      icon: <FaHandshake />,
      title: 'Brand Partnerships',
      description: 'Partner with influencer agencies and brands so they pay to reach creators through your platform.',
      tags: ['B2B revenue', 'Recurring'],
    },
    {
      icon: <FaCrown />,
      title: 'Premium Subscription',
      description: 'Users can pay extra to remove all ads and enjoy an ad-free experience.',
      tags: ['Subscription', 'Predictable'],
    },
  ];

  const targetAudience = [
    {
      icon: <FaSeedling />,
      title: 'Emerging Creators',
      description: 'Fresher creators depend on our tools to start their journey, which naturally grows our platform.',
      benefits: ['Easy onboarding', 'Affordable pricing', 'Learning resources'],
    },
    {
      icon: <FaVideo />,
      title: 'Professional Creators',
      description: 'Established creators looking to scale their content production and manage multiple platforms efficiently.',
      benefits: ['Advanced features', 'Team collaboration', 'Priority support'],
    },
    {
      icon: <FaBuilding />,
      title: 'Agencies & Brands',
      description: 'Marketing agencies and brands managing multiple creator accounts and campaigns.',
      benefits: ['Multi-account management', 'White-label options', 'Enterprise features'],
    },
  ];

  const feasibility = [
    { number: '01', title: 'Strong Market Demand', desc: 'India has millions of creators, so our creator-support platform faces strong demand.' },
    { number: '02', title: 'User Engagement', desc: 'Our daily tools (script, reminders, ideas) keep users active and bring steady traffic to our platform.' },
    { number: '03', title: 'Natural Growth', desc: 'Fresher creators depend on our tools to start their journey, which naturally grows our platform.' },
    { number: '04', title: 'Simple Adoption', desc: 'Our simple tools let creators join and start using the platform without confusion.' },
  ];

  const advantages = [
    'All-in-One Platform - Unlike competitors who offer fragmented solutions, we provide everything in one place.',
    'AI-Powered Innovation - Our advanced AI workspace is unique in the market, providing unmatched content generation capabilities.',
    'India-Focused Solution - Built specifically for the Indian creator ecosystem with local language support and cultural understanding.',
    'Affordable Pricing - Competitive pricing designed for the Indian market, making professional tools accessible to all.',
  ];

  return (
    <section id="market" className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 w-full relative overflow-hidden">
      {/* Market Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 right-10 w-80 h-80 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-lime-400 to-green-400 rounded-full blur-3xl" style={{animationDelay: '1s'}}></div>
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2310b981' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
      </div>

      <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
            Market Size
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-display text-gradient">
            The Booming Creator Economy
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            India has millions of content creators, creating unprecedented market opportunities
          </p>
        </div>

        {/* Market Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {marketStats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-primary-600 text-center"
            >
              <div className="text-4xl mb-4 flex justify-center text-primary-600">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</h3>
              <p className="text-gray-700 font-medium mb-2">{stat.label}</p>
              <span className="inline-block px-4 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-semibold">
                {stat.trend}
              </span>
            </div>
          ))}
        </div>

        {/* Revenue Streams */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
              Monetization
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display text-gray-900">
              Multiple Revenue Streams
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Creator Hub offers diverse ways to generate income
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {revenueStreams.map((stream, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-purple rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                  {stream.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {stream.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {stream.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stream.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Audience */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
              Target Audience
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display text-gray-900">
              Who We Serve
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {targetAudience.map((audience, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl mb-6">
                  {audience.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {audience.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {audience.description}
                </p>
                <ul className="space-y-2">
                  {audience.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                      <FaCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Feasibility */}
        <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 rounded-3xl p-12 mb-20">
          <div className="text-center mb-12">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
              Feasibility
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display text-white">
              Feasibility & Practicality
            </h2>
            <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
              Why our platform will succeed in the Indian market
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {feasibility.map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 relative"
              >
                <div className="absolute top-4 right-4 text-4xl font-bold text-white/10">
                  {item.number}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 relative z-10">
                  {item.title}
                </h3>
                <p className="text-purple-200 text-sm relative z-10">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
              Our Edge
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display text-gray-900">
              Competitive Advantages
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <FaCheckCircle className="text-green-500 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-700 leading-relaxed">
                    <strong className="text-gray-900">{advantage.split(' - ')[0]}</strong>
                    {' - '}
                    {advantage.split(' - ')[1]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Growth Strategy */}
        <div>
          <div className="text-center mb-12">
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
              Strategy
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display text-gray-900">
              Our Growth Strategy
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                phase: 'Phase 1',
                title: 'Launch & Validation',
                period: '0-6 months',
                items: ['Beta launch with 1,000 creators', 'Gather feedback and iterate', 'Build creator community', 'Establish marketplace partnerships'],
              },
              {
                phase: 'Phase 2',
                title: 'Scale & Monetize',
                period: '6-18 months',
                items: ['Reach 50,000 active users', 'Launch premium subscription tiers', 'Activate advertising revenue', 'Partner with 50+ brands'],
              },
              {
                phase: 'Phase 3',
                title: 'Expand & Dominate',
                period: '18+ months',
                items: ['1M+ registered creators', 'International expansion', 'Enterprise solutions', 'Strategic acquisitions'],
              },
            ].map((phase, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="mb-6">
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-full font-bold text-sm mb-2">
                    {phase.phase}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{phase.title}</h3>
                  <p className="text-primary-600 font-medium">{phase.period}</p>
                </div>
                <ul className="space-y-3">
                  {phase.items.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                      <FaCheckCircle className="text-primary-600 text-sm mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Market;
