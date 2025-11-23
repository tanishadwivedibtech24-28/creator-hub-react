import React, { useState, useRef, useEffect } from 'react';
import { FaTimes, FaPaperPlane, FaRobot, FaUser } from 'react-icons/fa';

const AIChat = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hi! 👋 I\'m your Content Creator AI Assistant. I can help you with:\n\n• Content strategy & planning\n• Platform-specific tips (Instagram, YouTube, TikTok)\n• Engagement & growth strategies\n• Video editing techniques\n• Monetization advice\n• Analytics & optimization\n\nWhat would you like to know?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Content creator keywords database
  const contentCreatorKeywords = [
    'content', 'creator', 'video', 'reel', 'youtube', 'instagram', 'tiktok', 'facebook',
    'editing', 'thumbnail', 'caption', 'hashtag', 'engagement', 'audience', 'subscriber',
    'follower', 'viral', 'algorithm', 'monetization', 'ad', 'sponsor', 'brand deal',
    'analytics', 'views', 'likes', 'comment', 'share', 'growth', 'strategy', 'platform',
    'post', 'upload', 'schedule', 'consistency', 'niche', 'trending', 'hook', 'cta',
    'seo', 'description', 'tag', 'playlist', 'story', 'live stream', 'podcast',
    'camera', 'microphone', 'lighting', 'editing software', 'premiere', 'final cut',
    'capcut', 'davinci', 'photoshop', 'canva', 'script', 'storyboard', 'b-roll',
    'transition', 'music', 'copyright', 'fair use', 'collaboration', 'collab',
    'influencer', 'affiliate', 'membership', 'patreon', 'merchandise', 'social media',
    'twitter', 'linkedin', 'pinterest', 'blog', 'website', 'thumbnail', 'banner',
    'profile', 'bio', 'link tree', 'call to action', 'watch time', 'retention',
    'click through rate', 'ctr', 'impression', 'reach', 'organic', 'paid promotion'
  ];

  const isContentCreatorQuery = (message) => {
    const lowerMessage = message.toLowerCase();
    return contentCreatorKeywords.some(keyword => lowerMessage.includes(keyword));
  };

  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    // Check if query is related to content creation
    if (!isContentCreatorQuery(userMessage)) {
      return "I apologize, but your question doesn't seem to be related to content creation. 🎬\n\nI specialize in helping content creators with:\n\n• Social media strategies\n• Video content optimization\n• Audience growth techniques\n• Monetization strategies\n• Content planning & scheduling\n• Platform-specific tips\n\nPlease ask me anything about content creation, and I'll be happy to help! 😊";
    }

    // Instagram/Reels related
    if (lowerMessage.includes('instagram') || lowerMessage.includes('reel')) {
      return "📱 **Instagram Reels Strategy:**\n\n• **Optimal Length:** 7-15 seconds for maximum engagement\n• **Best Posting Times:** 7-9 AM, 12-2 PM, 7-9 PM\n• **Hook First 3 Seconds:** Grab attention immediately\n• **Use Trending Audio:** Check the Reels tab daily\n• **Hashtags:** Use 5-8 relevant, mix of broad and niche\n• **Captions:** Keep it short, add a question or CTA\n• **Consistency:** Post 3-5 reels per week\n\n💡 **Pro Tip:** Engage with comments within the first hour to boost algorithm visibility!";
    }

    // YouTube related
    if (lowerMessage.includes('youtube') || lowerMessage.includes('video')) {
      return "🎥 **YouTube Growth Strategy:**\n\n• **Thumbnail Design:** High contrast, readable text, close-up faces\n• **Title Formula:** [Curiosity + Benefit + Keyword]\n• **First 30 Seconds:** Hook viewers immediately\n• **Video Length:** 8-12 mins for mid-roll ads, 15+ for watch time\n• **Upload Schedule:** Pick 2-3 days/week and stick to it\n• **SEO Optimization:** Use TubeBuddy or VidIQ for keywords\n• **End Screens:** Always add to promote other videos\n\n💡 **Pro Tip:** Create playlists to increase session watch time!";
    }

    // Growth/Audience related
    if (lowerMessage.includes('grow') || lowerMessage.includes('audience') || lowerMessage.includes('follower')) {
      return "📈 **Audience Growth Strategies:**\n\n• **Niche Down:** Be specific about your content category\n• **Consistency is King:** Post regularly on a schedule\n• **Engage Actively:** Reply to comments within 1 hour\n• **Cross-Promote:** Share content across platforms\n• **Collaborate:** Partner with creators in your niche\n• **Value First:** Solve problems, educate, or entertain\n• **Trending Topics:** Jump on trends relevant to your niche\n• **Call-to-Actions:** Ask viewers to like, comment, subscribe\n\n💡 **Pro Tip:** Focus on retention rate over vanity metrics!";
    }

    // Monetization related
    if (lowerMessage.includes('monetiz') || lowerMessage.includes('money') || lowerMessage.includes('earn') || lowerMessage.includes('income')) {
      return "💰 **Content Monetization Strategies:**\n\n• **Ad Revenue:** YouTube Partner Program (1K subs + 4K watch hours)\n• **Brand Deals:** Pitch to brands aligned with your niche\n• **Affiliate Marketing:** Promote products you genuinely use\n• **Digital Products:** Sell courses, presets, templates\n• **Memberships:** Patreon, YouTube memberships\n• **Sponsored Content:** Build media kit when you hit 10K followers\n• **Merchandise:** Launch when you have engaged community\n\n💡 **Pro Tip:** Diversify income streams - don't rely on one source!";
    }

    // Editing related
    if (lowerMessage.includes('edit') || lowerMessage.includes('software') || lowerMessage.includes('capcut') || lowerMessage.includes('premiere')) {
      return "✂️ **Video Editing Best Practices:**\n\n• **Software Options:**\n  - Beginners: CapCut (free), iMovie\n  - Intermediate: DaVinci Resolve (free), Filmora\n  - Professional: Premiere Pro, Final Cut Pro\n\n• **Editing Tips:**\n  - Cut out dead space and filler words\n  - Use jump cuts every 3-5 seconds\n  - Add text overlays for key points\n  - Background music at 20-30% volume\n  - Color grade for consistent look\n  - Export in 1080p minimum\n\n💡 **Pro Tip:** Create editing templates to speed up workflow!";
    }

    // Thumbnails related
    if (lowerMessage.includes('thumbnail')) {
      return "🖼️ **Thumbnail Design Secrets:**\n\n• **Face Close-ups:** Show emotion, eyes visible\n• **Bold Text:** Max 3-5 words, readable on mobile\n• **High Contrast:** Bright colors that pop\n• **Consistent Style:** Build recognizable brand\n• **Tools to Use:** Canva, Photoshop, Figma\n• **Size:** 1280x720px (16:9 ratio)\n• **A/B Test:** Try different styles, track CTR\n\n💡 **Pro Tip:** Thumbnail + Title combo should create curiosity gap!";
    }

    // Hashtags related
    if (lowerMessage.includes('hashtag')) {
      return "# **Hashtag Strategy Guide:**\n\n• **Mix Sizes:** \n  - 2-3 Large (1M+ posts): Broad reach\n  - 3-4 Medium (100K-1M): Targeted audience\n  - 3-4 Small (10K-100K): Engaged niche\n\n• **Best Practices:**\n  - Research competitors' hashtags\n  - Create branded hashtag\n  - Instagram: 5-8 hashtags (not 30!)\n  - TikTok: 3-5 hashtags\n  - Place in first comment or caption end\n\n💡 **Pro Tip:** Save hashtag sets for different content types!";
    }

    // Analytics related
    if (lowerMessage.includes('analytic') || lowerMessage.includes('metric') || lowerMessage.includes('track')) {
      return "📊 **Key Metrics to Track:**\n\n• **Watch Time:** Most important for YouTube\n• **Retention Rate:** Where do viewers drop off?\n• **CTR (Click-Through Rate):** Thumbnail performance\n• **Engagement Rate:** (Likes+Comments)/Followers × 100\n• **Best Performing Content:** Double down on what works\n• **Audience Demographics:** Age, location, interests\n• **Peak Activity Times:** When audience is online\n\n💡 **Pro Tip:** Review analytics weekly, adjust strategy monthly!";
    }

    // Engagement related
    if (lowerMessage.includes('engagement') || lowerMessage.includes('comment') || lowerMessage.includes('interact')) {
      return "💬 **Boost Engagement Tactics:**\n\n• **Ask Questions:** End videos/posts with questions\n• **Respond Fast:** Reply to comments within 1 hour\n• **Create Polls:** Use Instagram/YouTube polls\n• **Story Features:** Use interactive stickers\n• **Community Tab:** Post updates, polls (YouTube)\n• **Pin Comments:** Highlight best/funny comments\n• **Go Live:** Real-time interaction builds connection\n• **User-Generated Content:** Feature followers' content\n\n💡 **Pro Tip:** Controversy (respectfully) drives comments!";
    }

    // Consistency/Schedule related
    if (lowerMessage.includes('consistent') || lowerMessage.includes('schedule') || lowerMessage.includes('when to post')) {
      return "📅 **Content Consistency Guide:**\n\n• **Posting Frequency:**\n  - YouTube: 1-2 videos/week minimum\n  - Instagram: 4-5 posts/week + daily stories\n  - TikTok: 1-3 videos/day\n  - Twitter: 3-5 tweets/day\n\n• **Best Posting Times (General):**\n  - Morning: 7-9 AM (commute time)\n  - Lunch: 12-2 PM (break scrolling)\n  - Evening: 6-9 PM (relaxation time)\n\n• **Batch Content:** Film multiple pieces in one session\n\n💡 **Pro Tip:** Use scheduling tools like Later, Buffer, or Hootsuite!";
    }

    // Trending/Viral related
    if (lowerMessage.includes('viral') || lowerMessage.includes('trend')) {
      return "🔥 **Going Viral Strategy:**\n\n• **Ride Trends Early:** Jump on trends within 24-48 hours\n• **Add Your Twist:** Don't copy, add unique perspective\n• **Hook in 1 Second:** Grab attention FAST\n• **Emotion Triggers:** Make people laugh, cry, or inspired\n• **Shareability Factor:** Would YOU share it?\n• **Timing Matters:** Post when trend is rising, not peaked\n• **Use Trending Audio:** Especially on TikTok/Reels\n\n💡 **Pro Tip:** One viral video won't sustain - focus on consistency!";
    }

    // Algorithm related
    if (lowerMessage.includes('algorithm')) {
      return "🤖 **Understanding Platform Algorithms:**\n\n• **YouTube:**\n  - Watch time > Views\n  - Click-through rate matters\n  - Session time (keeping people on platform)\n\n• **Instagram:**\n  - Engagement in first hour is crucial\n  - Saves > Likes\n  - Time spent on post\n\n• **TikTok:**\n  - Completion rate (watch full video)\n  - Re-watches count\n  - Quick engagement (first few videos)\n\n💡 **Pro Tip:** Algorithm favors content that keeps users on platform longer!";
    }

    // Generic content creation advice
    return "🎬 **General Content Creation Tips:**\n\n• **Quality Over Quantity:** Better to post 3 great videos than 7 mediocre ones\n• **Know Your Audience:** Create content they want, not what you think is cool\n• **Study Competitors:** Analyze what works in your niche\n• **Invest in Equipment:** Good audio > Good video quality\n• **Learn Continuously:** Platforms evolve, stay updated\n• **Be Authentic:** Your unique personality is your advantage\n• **Patience Required:** Growth takes 6-12 months minimum\n\n💡 **Pro Tip:** Focus on one platform first, master it, then expand!";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMsg = {
      type: 'user',
      text: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        text: generateAIResponse(inputMessage),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl border-2 border-indigo-200 w-[380px] h-[600px] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <FaRobot className="text-white text-2xl" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Creator AI</h3>
              <p className="text-white/80 text-xs">Your Content Assistant</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-lg transition-all"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-indigo-50/50 via-purple-50/30 to-pink-50/50">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-2 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'bot' && (
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <FaRobot className="text-white text-sm" />
                </div>
              )}
              
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'bg-white border-2 border-indigo-100 text-gray-800'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                <span className={`text-[10px] mt-1 block ${message.type === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              {message.type === 'user' && (
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <FaUser className="text-white text-sm" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 justify-start">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <FaRobot className="text-white text-sm" />
              </div>
              <div className="bg-white border-2 border-indigo-100 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t-2 border-indigo-100">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about content creation..."
              className="flex-1 px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:border-indigo-500 text-sm"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaPaperPlane className="text-lg" />
            </button>
          </div>
          <p className="text-[10px] text-gray-500 mt-2 text-center">
            AI specialized in content creation topics only
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
