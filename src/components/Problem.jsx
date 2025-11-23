import React from 'react';
import { FaClock, FaLightbulb, FaSearch, FaPuzzlePiece, FaExclamationTriangle } from 'react-icons/fa';

const Problem = () => {
  const problems = [
    {
      number: '01',
      icon: <FaClock />,
      title: 'Time Management Crisis',
      description: 'Creators lose most of their time on planning and analytics instead of actual content creation. The constant juggling between multiple platforms leaves little room for creativity.',
      impact: 'High Impact',
      color: 'red',
    },
    {
      number: '02',
      icon: <FaLightbulb />,
      title: 'Content Ideation Struggles',
      description: 'Finding trending content ideas is difficult, leading to low engagement and repetitive content. Creators spend hours researching what works.',
      impact: 'Medium Impact',
      color: 'orange',
    },
    {
      number: '03',
      icon: <FaSearch />,
      title: 'Finding Trending Topics',
      description: 'Creators struggle to find trending ideas and spend too much time on thumbnails, captions, and scripts, which slows down content output significantly.',
      impact: 'High Impact',
      color: 'red',
    },
    {
      number: '04',
      icon: <FaPuzzlePiece />,
      title: 'Fragmented Tool Ecosystem',
      description: 'Existing tools are scattered across many apps, creating confusion and inefficiency. Creators need to manage multiple subscriptions and learn various interfaces.',
      impact: 'Medium Impact',
      color: 'orange',
    },
  ];

  const stats = [
    { value: '65%', label: 'Time spent on non-creative tasks', icon: <FaClock /> },
    { value: '8+', label: 'Average tools used per creator', icon: <FaPuzzlePiece /> },
    { value: '40%', label: 'Drop in engagement due to inconsistency', icon: <FaExclamationTriangle /> },
    { value: '$200+', label: 'Monthly spend on multiple tools', icon: <FaLightbulb /> },
  ];

  return (
    <section id="problem" className="py-24 bg-gradient-to-b from-gray-50 to-white w-full">
      <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wide bg-red-50 px-4 py-2 rounded-full inline-block">
            The Challenge
          </span>
          <h2 className="mt-6 text-4xl md:text-5xl font-bold font-display text-gray-900">
            What Content Creators Are
            <span className="block mt-2 text-gradient">Facing Today</span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Modern content creators are overwhelmed with numerous challenges that prevent them from focusing on what they do best - creating content.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-6 right-6 text-6xl font-bold text-gray-50 group-hover:text-primary-50 transition-colors">
                {problem.number}
              </div>
              
              <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center text-white text-xl mb-6 shadow-sm">
                {problem.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10 group-hover:text-primary-600 transition-colors">
                {problem.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-4 relative z-10">
                {problem.description}
              </p>

              <div className="relative z-10">
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                  problem.color === 'red'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-orange-100 text-orange-700'
                }`}>
                  {problem.impact}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-3xl p-12 text-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              The Numbers Don't Lie
            </h2>
            <p className="text-purple-200 text-lg">
              Statistical evidence of creator challenges
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-4 flex justify-center text-purple-300">
                  {stat.icon}
                </div>
                <h3 className="text-4xl font-bold mb-2">{stat.value}</h3>
                <p className="text-purple-200 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">
              Daily Struggles
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold font-display text-gray-900">
              A Day in the Life of a Creator
            </h2>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-purple"></div>

            {[
              { time: 'Morning', title: 'Content Planning', desc: 'Spending 2-3 hours researching trends, planning posts across multiple platforms, and creating content calendars manually.' },
              { time: 'Afternoon', title: 'Content Creation', desc: 'Creating thumbnails, writing scripts, recording videos - but constantly interrupted by posting schedules and platform requirements.' },
              { time: 'Evening', title: 'Multi-Platform Posting', desc: 'Logging into 5+ different platforms, reformatting content for each, and manually posting - taking hours that could be creative time.' },
              { time: 'Night', title: 'Analytics & Engagement', desc: 'Checking multiple dashboards, responding to comments across platforms, and trying to understand what worked and what didn\'t.' },
            ].map((item, index) => (
              <div key={index} className={`relative mb-12 md:flex ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="md:w-1/2"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-purple-600 rounded-full border-4 border-white shadow-lg hidden md:block"></div>
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <span className="text-purple-600 font-bold text-sm uppercase">{item.time}</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
