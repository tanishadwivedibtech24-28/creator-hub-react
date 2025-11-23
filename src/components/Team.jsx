import React from 'react';
import { FaUser, FaLinkedinIn, FaGithub, FaTwitter, FaLightbulb, FaUsers, FaHeart, FaRocket, FaPalette, FaChartBar } from 'react-icons/fa';

const Team = () => {
  const teamMembers = [
    {
      name: 'Tarun Pandey',
      role: 'Co-Founder & Tech Lead',
      description: 'Full-stack developer with expertise in AI/ML and cloud architecture. Passionate about building scalable solutions.',
      skills: ['AI/ML', 'Backend', 'Cloud'],
    },
    {
      name: 'Ojaswi Dwivedi',
      role: 'Co-Founder & Product Lead',
      description: 'Product strategist with a keen eye for user experience and market trends. Drives product vision and roadmap.',
      skills: ['Product', 'UX Design', 'Strategy'],
    },
    {
      name: 'Shubhi Dixit',
      role: 'Co-Founder & Marketing Lead',
      description: 'Creative marketing specialist with deep understanding of creator economy and digital marketing strategies.',
      skills: ['Marketing', 'Growth', 'Content'],
    },
    {
      name: 'Dharmendra Kumar',
      role: 'Co-Founder & Development Lead',
      description: 'Software engineer specializing in frontend technologies and automation. Focused on delivering seamless user experiences.',
      skills: ['Frontend', 'Automation', 'DevOps'],
    },
  ];

  const values = [
    { icon: <FaLightbulb />, title: 'Innovation', desc: 'We constantly push boundaries to create cutting-edge solutions for creators.' },
    { icon: <FaUsers />, title: 'Creator-First', desc: 'Every decision we make is centered around empowering content creators.' },
    { icon: <FaHeart />, title: 'Passion', desc: 'We\'re driven by genuine passion for technology and creator success.' },
    { icon: <FaRocket />, title: 'Excellence', desc: 'We strive for excellence in every feature, design, and interaction.' },
  ];

  return (
    <section id="team" className="py-24 bg-gradient-to-b from-gray-50 to-white w-full">
      <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
            Our Team
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-display text-gradient">
            Meet Team CryptoCoders
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            The innovators behind Creator Hub
          </p>
        </div>

        {/* Team Intro */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-12 text-center">
            <div className="text-white">
              <div className="text-6xl mb-6 flex justify-center">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
                  <FaUsers className="text-5xl" />
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-2">CRYPTO</h2>
              <h3 className="text-3xl font-light">CODERS</h3>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-card hover:shadow-card-hover transition-all duration-300">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              We believe that every creator deserves powerful, accessible tools to amplify their voice and reach. Creator Hub was born from our passion for technology and our commitment to solving real problems faced by content creators across India.
            </p>
          </div>
        </div>

        {/* Team Members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <div className="w-32 h-32 bg-white rounded-full mx-auto flex items-center justify-center relative z-10">
                  <FaUser className="text-5xl text-primary-600" />
                </div>
                <div className="flex justify-center space-x-3 mt-6 relative z-10">
                  {[FaLinkedinIn, FaGithub, FaTwitter].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="w-10 h-10 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary-600 transition-all duration-300"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-semibold text-sm mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {member.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold text-sm uppercase tracking-wide px-4 py-2 rounded-full">
              Our Values
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold font-display text-gray-900">
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Creativity & Impact */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 rounded-3xl p-10 text-white">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center text-2xl">
                <FaPalette />
              </div>
              <h3 className="text-2xl font-bold">Creativity</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FaRocket className="text-white/80 mt-1 flex-shrink-0" />
                <p className="text-white/90">
                  Clean and minimal design that helps creators focus on content, not complexity.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <FaRocket className="text-purple-300 mt-1 flex-shrink-0" />
                <p className="text-purple-100">
                  Smart tools for new creators like idea prompts, script formats, and posting guides.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-10 text-white">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center text-2xl">
                <FaChartBar />
              </div>
              <h3 className="text-2xl font-bold">Impact</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FaRocket className="text-white/80 mt-1 flex-shrink-0" />
                <p className="text-white/90">
                  Creators save time, plan better, and stay consistent.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <FaRocket className="text-cyan-300 mt-1 flex-shrink-0" />
                <p className="text-cyan-100">
                  Daily-use tools create strong habits, helping creators stay active in the long run.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
