import React, { useState, useEffect } from 'react';
import { 
  FaHome, FaUser, FaRocket, FaChartLine, FaBullseye, FaLightbulb, 
  FaCalendarAlt, FaTrophy, FaSignOutAlt, FaTrash, FaMagic, FaSpinner
} from 'react-icons/fa';

const Dashboard = ({ onLogout, onBackToHome }) => {
  const [userData, setUserData] = useState(null);
  const [aiInsights, setAiInsights] = useState(null);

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
          phase: '1',
          title: 'Getting Started',
          color: 'from-blue-500 to-blue-600',
          tasks: [
            'Complete your Creator Hub profile',
            'Connect all social media accounts',
            'Set up content calendar',
            'Define target audience',
          ],
        },
        {
          phase: '2',
          title: 'Content Strategy',
          color: 'from-purple-500 to-purple-600',
          tasks: [
            'Create 30-day content plan',
            'Use AI for content ideation',
            'Schedule first batch of posts',
            'Set up analytics tracking',
          ],
        },
        {
          phase: '3',
          title: 'Growth & Engagement',
          color: 'from-pink-500 to-pink-600',
          tasks: [
            'Analyze top-performing content',
            'Engage with community daily',
            'Collaborate with 2-3 creators',
            'Try different content formats',
          ],
        },
        {
          phase: '4',
          title: 'Scale & Monetize',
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
        { day: 'Mon', task: 'Content brainstorming', time: '1h', icon: '💡' },
        { day: 'Tue', task: 'Create main content', time: '2-3h', icon: '🎬' },
        { day: 'Wed', task: 'Repurpose content', time: '1h', icon: '♻️' },
        { day: 'Thu', task: 'Community engagement', time: '30m', icon: '💬' },
        { day: 'Fri', task: 'Schedule next week', time: '1h', icon: '📅' },
        { day: 'Weekend', task: 'Analytics review', time: '1h', icon: '📊' },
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
    <div className="min-h-screen w-screen max-w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-x-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full opacity-20 blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
        
        {/* Dot Pattern */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        ></div>
        
        {/* Wave Pattern */}
        <svg className="absolute bottom-0 w-full h-64 opacity-10" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="url(#dashboardGradient)" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          <defs>
            <linearGradient id="dashboardGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Top Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b-2 border-indigo-100">
        <div className="w-full max-w-full px-4 md:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-lg">
              {userData.name?.charAt(0) || 'U'}
            </div>
            <div>
              <h1 className="text-xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Creator Hub Dashboard</h1>
              <p className="text-sm text-gray-600 font-medium">{userData.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold transition-all"
            >
              <FaHome />
              Home
            </button>
            <button
              onClick={handleDeleteAccount}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-all shadow-md"
            >
              <FaTrash />
              Delete
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all shadow-md"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="w-full px-2 md:px-4 lg:px-6 py-5 relative z-10 overflow-x-hidden max-w-[1920px] mx-auto">
        {/* Welcome Header */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
            Welcome back, <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">{userData.name?.split(' ')[0]}</span>! 👋
          </h1>
          <p className="text-lg text-gray-600 font-medium">Here's what's happening with your content today</p>
        </div>

        {/* Top Priority Section - Streak & Today's Goals Combined */}
        <div className="grid lg:grid-cols-3 gap-5 mb-6">
          {/* Streak Card - Hero */}
          <div className="lg:col-span-1 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 rounded-3xl shadow-2xl p-8 text-white relative overflow-hidden group hover:scale-105 transition-all duration-300">
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-all"></div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-white/25 rounded-2xl flex items-center justify-center backdrop-blur-sm shadow-xl">
                  <span className="text-4xl">🔥</span>
                </div>
                <div className="text-right">
                  <div className="text-5xl font-black mb-1">7</div>
                  <div className="text-sm font-semibold text-white/90">Days</div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Active Streak!</h3>
              <p className="text-white/90 text-sm mb-4">You're on fire! Keep posting daily to maintain your streak.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <span className="font-bold">85%</span>
                </div>
                <p className="text-xs text-white/80">3 more days to reach 10-day milestone!</p>
              </div>
            </div>
          </div>

          {/* Today's Primary Goals */}
          <div className="lg:col-span-2 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 border-2 border-indigo-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <FaBullseye className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900">Today's Goals</h3>
                  <p className="text-sm text-gray-600 font-medium">Your daily action plan</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-4 py-2 bg-green-100 text-green-700 rounded-xl font-bold text-sm">1/3 Done</div>
              </div>
            </div>
            <div className="grid gap-4">
              <label className="group flex items-center gap-4 p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200 cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all">
                <input type="checkbox" className="w-6 h-6 text-green-600 rounded-lg focus:ring-2 focus:ring-green-500 cursor-pointer" defaultChecked />
                <div className="flex-1">
                  <p className="font-bold text-lg text-gray-900 mb-1">✅ Post morning reel</p>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1">⏰ 9:00 AM</span>
                    <span className="px-2 py-0.5 bg-green-200 text-green-800 rounded-full text-xs font-bold">HIGH PRIORITY</span>
                  </div>
                </div>
              </label>
              <label className="group flex items-center gap-4 p-5 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200 cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all">
                <input type="checkbox" className="w-6 h-6 text-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500 cursor-pointer" />
                <div className="flex-1">
                  <p className="font-bold text-lg text-gray-900 mb-1">💬 Respond to comments</p>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1">⌛ 30 minutes</span>
                    <span className="px-2 py-0.5 bg-blue-200 text-blue-800 rounded-full text-xs font-bold">MEDIUM</span>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>



        {/* Performance Metrics */}
        <div className="mb-6">
          <h2 className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-2">
            <span>📈</span> Performance Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Total Content */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-xl p-7 border-2 border-blue-100 hover:scale-105 hover:shadow-2xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <FaRocket className="text-white text-2xl" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-gray-900">24</div>
                  <div className="text-sm font-bold text-gray-500">Posts</div>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Total Content</h3>
              <p className="text-sm text-green-600 font-bold flex items-center gap-1">
                <span>↑</span> +3 this week
              </p>
              <div className="mt-4 flex gap-1 h-10">
                {[65, 80, 70, 90, 75, 85, 95].map((height, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg opacity-70 hover:opacity-100 transition-opacity" style={{height: `${height}%`}}></div>
                ))}
              </div>
            </div>

            {/* Engagement Rate */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-xl p-7 border-2 border-green-100 hover:scale-105 hover:shadow-2xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <FaChartLine className="text-white text-2xl" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-gray-900">12.5%</div>
                  <div className="text-sm font-bold text-gray-500">Rate</div>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Engagement</h3>
              <p className="text-sm text-green-600 font-bold flex items-center gap-1">
                <span>↑</span> +2.3% from last week
              </p>
              <div className="mt-4">
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>

            {/* Goals Progress */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-xl p-7 border-2 border-purple-100 hover:scale-105 hover:shadow-2xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <FaTrophy className="text-white text-2xl" />
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-gray-900">5<span className="text-2xl text-gray-400">/8</span></div>
                  <div className="text-sm font-bold text-gray-500">Goals</div>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Monthly Goals</h3>
              <p className="text-sm text-purple-600 font-bold">3 more to complete!</p>
              <div className="mt-4">
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-pink-400 rounded-full" style={{width: '62.5%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions - Enhanced */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-6 mb-4 border-2 border-pink-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <FaLightbulb className="text-white text-xl" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Quick Actions</h3>
              <p className="text-sm text-gray-600">Fast access to important features</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button className="group p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200 hover:shadow-xl hover:scale-105 transition-all text-center">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">📝</div>
              <p className="text-sm font-bold text-gray-900">New Post</p>
              <p className="text-xs text-gray-600 mt-1">Create content</p>
            </button>
            <button className="group p-5 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 hover:shadow-xl hover:scale-105 transition-all text-center">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">📊</div>
              <p className="text-sm font-bold text-gray-900">Analytics</p>
              <p className="text-xs text-gray-600 mt-1">View stats</p>
            </button>
            <button className="group p-5 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border-2 border-orange-200 hover:shadow-xl hover:scale-105 transition-all text-center">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">📅</div>
              <p className="text-sm font-bold text-gray-900">Schedule</p>
              <p className="text-xs text-gray-600 mt-1">Plan posts</p>
            </button>
            <button className="group p-5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200 hover:shadow-xl hover:scale-105 transition-all text-center">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">💬</div>
              <p className="text-sm font-bold text-gray-900">Messages</p>
              <p className="text-xs text-gray-600 mt-1">Inbox</p>
            </button>
          </div>
        </div>

        {/* Recent Activity - New Feature */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          {/* Recent Posts */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-6 border-2 border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                <FaCalendarAlt className="text-white text-lg" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Recent Posts</h3>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Morning motivation reel', time: '2 hours ago', likes: '1.2K', comments: '84' },
                { title: 'Tutorial: Edit like a pro', time: '1 day ago', likes: '856', comments: '42' },
                { title: 'Behind the scenes', time: '2 days ago', likes: '2.3K', comments: '156' },
              ].map((post, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-lg flex items-center justify-center text-2xl">
                    🎥
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-gray-900 truncate">{post.title}</p>
                    <p className="text-xs text-gray-600">{post.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-600">❤️ {post.likes}</p>
                    <p className="text-xs text-gray-600">💬 {post.comments}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Insights */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-6 border-2 border-green-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                <FaChartLine className="text-white text-lg" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">This Week's Performance</h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Total Views</span>
                  <span className="text-sm font-bold text-green-600">15.4K</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-4/5 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Likes</span>
                  <span className="text-sm font-bold text-pink-600">2.1K</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-red-500 w-3/5 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Comments</span>
                  <span className="text-sm font-bold text-blue-600">384</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 w-2/5 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">Shares</span>
                  <span className="text-sm font-bold text-purple-600">156</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-1/3 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Dashboard;
