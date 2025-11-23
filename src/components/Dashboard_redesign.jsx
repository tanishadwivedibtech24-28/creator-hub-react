import React, { useState, useEffect } from 'react';
import { 
  FaHome, FaUser, FaRocket, FaChartLine, FaBullseye, FaLightbulb, 
  FaCalendarAlt, FaTrophy, FaSignOutAlt, FaTrash, FaMagic, FaSpinner
} from 'react-icons/fa';

const Dashboard = ({ onLogout, onBackToHome }) => {
  const [userData, setUserData] = useState(null);
  const [aiInsights, setAiInsights] = useState(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('userData') || '{}');
    setUserData(data);
    
    if (data.onboardingAnswers) {
      const insights = generateAIInsights(data);
      setAiInsights(insights);
    }
  }, []);

  const generateAIInsights = (data) => {
    const answers = data.onboardingAnswers;
    const goals = answers[7] || [];
    
    return {
      roadmap: [
        {
          phase: 'Foundation',
          title: 'Setup & Start',
          color: 'from-blue-500 to-blue-600',
          tasks: [
            'Complete your Creator Hub profile',
            'Connect all social media accounts',
            'Set up content calendar',
            'Define target audience',
          ],
        },
        {
          phase: 'Strategy',
          title: 'Plan Content',
          color: 'from-purple-500 to-purple-600',
          tasks: [
            'Create 30-day content plan',
            'Use AI for content ideation',
            'Schedule first batch of posts',
            'Set up analytics tracking',
          ],
        },
        {
          phase: 'Growth',
          title: 'Engage & Expand',
          color: 'from-pink-500 to-pink-600',
          tasks: [
            'Analyze top-performing content',
            'Engage with community daily',
            'Collaborate with 2-3 creators',
            'Try different content formats',
          ],
        },
        {
          phase: 'Scale',
          title: 'Monetize',
          color: 'from-green-500 to-green-600',
          tasks: [
            'Reach out to brand partners',
            'Launch monetization strategy',
            'Automate repetitive tasks',
            'Scale content production',
          ],
        },
      ],
      recommendations: {
        focus: 'Focus on AI content ideation tools',
        timeOptimization: 'Save 15-20 hours/week with automation',
        growthStrategy: 'Scale content while maintaining quality',
      },
      aiPlan: [
        { day: 'Mon', task: 'Content brainstorming', time: '1h' },
        { day: 'Tue', task: 'Create main content', time: '2-3h' },
        { day: 'Wed', task: 'Repurpose content', time: '1h' },
        { day: 'Thu', task: 'Community engagement', time: '30m' },
        { day: 'Fri', task: 'Schedule next week', time: '1h' },
        { day: 'Weekend', task: 'Analytics review', time: '1h' },
      ],
      goals: goals.length > 0 ? goals : ['Grow audience', 'Increase engagement', 'Monetize content'],
      improvements: [
        'Use AI-powered content suggestions',
        'Automate posting schedules',
        'Leverage analytics for insights',
        'Batch-create content efficiently',
        'Use templates for faster creation',
      ],
    };
  };

  const handleGenerateAIPlan = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsGenerating(true);
    
    setTimeout(() => {
      const customPlan = {
        title: aiPrompt,
        roadmap: [
          {
            step: '1. Getting Started',
            title: 'Foundation & Setup',
            tasks: [
              `Research what works best for "${aiPrompt}"`,
              'Study successful examples in your niche',
              'Define your unique value proposition',
              'Set up essential tools and platforms',
            ]
          },
          {
            step: '2. Content Strategy',
            title: 'Planning & Creation',
            tasks: [
              'Develop your content pillars and themes',
              'Create a content calendar',
              'Build content templates for consistency',
              'Produce high-quality initial content',
            ]
          },
          {
            step: '3. Launch & Growth',
            title: 'Execute & Optimize',
            tasks: [
              'Publish consistently on schedule',
              'Engage with your audience daily',
              'Track metrics and analytics',
              'Iterate based on performance data',
            ]
          },
          {
            step: '4. Scale & Monetize',
            title: 'Expansion & Revenue',
            tasks: [
              'Diversify content formats',
              'Build partnerships and collaborations',
              'Implement monetization strategies',
              'Automate repetitive workflows',
            ]
          },
        ],
        tips: [
          'Consistency beats perfection',
          'Engage authentically',
          'Analyze data regularly',
          'Quality over quantity',
        ]
      };
      
      setGeneratedPlan(customPlan);
      setIsGenerating(false);
      setAiPrompt('');
    }, 2000);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      localStorage.removeItem('userData');
      onLogout();
    }
  };

  if (!userData) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
      {/* Themed Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM4YjVjZjYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoMnYyaC0yem0tMiAyaDJ2MmgtMnptLTIgMGgydjJoLTJ6bS0yLTJoMnYyaC0yem0tMi0yaDF2Mmg tMXptLTIgMGgxdjJoLTF6bTAgMGgxdjJoLTF6bS0yIDBoMXYyaC0xem0tMi0yaDF2Mmg tMXptLTIgMGgxdjJoLTF6bS0yIDBoMXYyaC0xeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
      
      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full filter blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400/20 rounded-full filter blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>

      {/* Top Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <div className="w-full px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gradient">Creator Hub Dashboard</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold transition-all"
            >
              <FaHome />
              Home
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-xl font-semibold transition-all"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="w-full max-w-[1800px] mx-auto px-4 md:px-6 lg:px-8 py-6 relative z-10">
        {/* Profile Section */}
        <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-4 mb-5 border border-white/50">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
                {userData.name?.charAt(0) || 'U'}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">{userData.name}</h2>
                <div className="space-y-0.5 text-xs text-gray-600">
                  <p><span className="font-semibold">Email:</span> {userData.email}</p>
                  <p><span className="font-semibold">Phone:</span> {userData.phone}</p>
                  <p><span className="font-semibold">Location:</span> {userData.state}, {userData.country}</p>
                </div>
              </div>
            </div>
            <button
              onClick={handleDeleteAccount}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-semibold transition-all text-sm"
            >
              <FaTrash />
              Delete Account
            </button>
          </div>
        </div>

        {/* AI Generator Section */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-xl p-5 mb-5 text-white border border-white/20">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <FaMagic className="text-xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold">AI Content Planner</h3>
              <p className="text-white/80 text-xs">Generate personalized roadmap instantly</p>
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleGenerateAIPlan()}
              placeholder="e.g., 'YouTube gaming channel growth strategy'"
              className="flex-1 px-3 py-2.5 rounded-lg bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/50 text-xs"
              disabled={isGenerating}
            />
            <button
              onClick={handleGenerateAIPlan}
              disabled={isGenerating || !aiPrompt.trim()}
              className="px-5 py-2.5 bg-white text-indigo-600 rounded-lg font-bold hover:bg-white/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-xs shadow-md"
            >
              {isGenerating ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FaMagic />
                  Generate
                </>
              )}
            </button>
          </div>
        </div>

        {/* Generated AI Plan */}
        {generatedPlan && (
          <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-5 mb-5 animate-fade-in border border-white/50">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-md">
                <FaRocket className="text-white text-base" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">{generatedPlan.title}</h3>
                <p className="text-xs text-gray-600">Your Personalized Roadmap</p>
              </div>
            </div>
            
            {/* Roadmap Steps */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              {generatedPlan.roadmap.map((phase, idx) => (
                <div key={idx} className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-lg p-3 border border-indigo-100 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs font-bold flex items-center justify-center shadow">{idx + 1}</span>
                    <h4 className="font-bold text-indigo-700 text-xs">{phase.title}</h4>
                  </div>
                  <p className="text-[10px] font-semibold text-gray-600 mb-2">{phase.step}</p>
                  <ul className="space-y-1 text-[10px] text-gray-700">
                    {phase.tasks.map((task, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-green-500 mt-0.5">✓</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Pro Tips */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-3 border border-amber-200">
              <h4 className="font-bold text-gray-900 mb-2 text-xs flex items-center gap-1.5">
                <span className="text-amber-600">💡</span> Pro Tips
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {generatedPlan.tips.map((tip, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[10px] text-gray-700 bg-white/60 rounded px-2 py-1.5">
                    <span className="text-amber-500 font-bold">✓</span>
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AI Insights Grid */}
        {aiInsights && (
          <>
            {/* Top Row - Key Metrics */}
            <div className="grid lg:grid-cols-4 gap-3 mb-5">
              {/* Your Roadmap */}
              <div className="lg:col-span-2 bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-4 border border-white/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
                    <FaRocket className="text-white text-sm" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900">Your Roadmap</h3>
                </div>
                <div className="space-y-3">
                  {aiInsights.roadmap.map((phase, idx) => (
                    <div key={idx} className="border-l-3 border-indigo-600 pl-2">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full text-[10px] font-bold">
                          {phase.phase}
                        </span>
                        <h4 className="font-bold text-gray-900 text-xs">{phase.title}</h4>
                      </div>
                      <ul className="space-y-1 text-[10px] text-gray-600">
                        {phase.tasks.map((task, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">✓</span>
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Your Goals */}
              <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-4 border border-white/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-md">
                    <FaBullseye className="text-white text-sm" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900">Goals</h3>
                </div>
                <div className="space-y-1.5">
                  {aiInsights.goals.map((goal, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 p-2 bg-green-50 rounded-lg border border-green-100">
                      <FaTrophy className="text-green-600 text-xs" />
                      <span className="font-semibold text-gray-900 text-xs">{goal}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What to Improve */}
              <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-4 border border-white/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center shadow-md">
                    <FaLightbulb className="text-white text-sm" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900">Improve</h3>
                </div>
                <div className="space-y-1.5">
                  {aiInsights.improvements.map((improvement, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 p-2 bg-orange-50 rounded-lg border border-orange-100">
                      <span className="text-orange-600 font-bold text-xs">{idx + 1}.</span>
                      <p className="text-gray-700 text-[10px]">{improvement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Second Row - Weekly Planner */}
            <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg p-4 border border-white/50 mb-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center shadow-md">
                  <FaCalendarAlt className="text-white text-sm" />
                </div>
                <h3 className="text-base font-bold text-gray-900">AI Weekly Planner</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                {aiInsights.aiPlan.map((plan, idx) => (
                  <div key={idx} className="p-2.5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-100 hover:shadow-md transition-shadow">
                    <h4 className="font-bold text-gray-900 text-xs mb-1">{plan.day}</h4>
                    <p className="text-[10px] text-gray-600 mb-1.5">{plan.task}</p>
                    <span className="inline-block bg-white px-1.5 py-0.5 rounded text-[10px] font-semibold text-blue-600 border border-blue-200">
                      {plan.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl shadow-xl p-5 text-white border border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <FaChartLine className="text-xl" />
                <h3 className="text-lg font-bold">AI-Powered Recommendations</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <h4 className="font-bold text-sm mb-1.5">Focus Area</h4>
                  <p className="text-white/90 text-xs">{aiInsights.recommendations.focus}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <h4 className="font-bold text-sm mb-1.5">Time Optimization</h4>
                  <p className="text-white/90 text-xs">{aiInsights.recommendations.timeOptimization}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                  <h4 className="font-bold text-sm mb-1.5">Growth Strategy</h4>
                  <p className="text-white/90 text-xs">{aiInsights.recommendations.growthStrategy}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
