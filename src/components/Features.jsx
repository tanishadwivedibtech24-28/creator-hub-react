import React, { useState, useEffect } from 'react';
import { FaInstagram, FaFacebook, FaSearch, FaChartLine, FaCalendarAlt, FaLightbulb, FaSpinner, FaCheckCircle, FaMagic, FaRocket, FaBell, FaTimes, FaPlus, FaClock, FaCheck, FaFileImage, FaLanguage, FaFileAlt } from 'react-icons/fa';
import Tesseract from 'tesseract.js';

const Features = () => {
  const [socialId, setSocialId] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [detectedPlatform, setDetectedPlatform] = useState(null);
  
  // AI Content Planner states
  const [contentPrompt, setContentPrompt] = useState('');
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);

  // Script Writing states
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [generatedScript, setGeneratedScript] = useState(null);

  // Thumbnail Maker states
  const [thumbnailText, setThumbnailText] = useState('');
  const [thumbnailSubtext, setThumbnailSubtext] = useState('');
  const [thumbnailStyle, setThumbnailStyle] = useState('bold');
  const [thumbnailColor, setThumbnailColor] = useState('blue');
  const [thumbnailFont, setThumbnailFont] = useState('sans');
  const [thumbnailEmoji, setThumbnailEmoji] = useState('');
  const [thumbnailEffect, setThumbnailEffect] = useState('gradient');
  const [thumbnailLayout, setThumbnailLayout] = useState('center');
  const [thumbnailTemplate, setThumbnailTemplate] = useState('modern');
  const [thumbnailBorder, setThumbnailBorder] = useState('none');
  const [thumbnailIcon, setThumbnailIcon] = useState('');
  const [thumbnailImage, setThumbnailImage] = useState(null);
  const [thumbnailTextPosition, setThumbnailTextPosition] = useState('center');
  const [generatedThumbnail, setGeneratedThumbnail] = useState(null);

  // AI Video Analysis states
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [isAnalyzingVideo, setIsAnalyzingVideo] = useState(false);
  const [videoAnalysisProgress, setVideoAnalysisProgress] = useState(0);
  const [videoAnalysisResult, setVideoAnalysisResult] = useState(null);
  const [detectedMoments, setDetectedMoments] = useState([]);
  const [selectedMoment, setSelectedMoment] = useState(null);

  // Calendar & Schedule states
  const [selectedDate, setSelectedDate] = useState(null);
  const [savedSchedules, setSavedSchedules] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationData, setNotificationData] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [scheduleDescription, setScheduleDescription] = useState('');
  const [scheduleTime, setScheduleTime] = useState('09:00');
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [reminderIntervals, setReminderIntervals] = useState({});
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every second for live timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const detectPlatform = (id) => {
    // Simple detection logic - can be enhanced
    if (id.includes('instagram.com') || id.startsWith('@') || (!id.includes('.') && !id.includes(' '))) {
      return 'instagram';
    } else if (id.includes('facebook.com') || id.includes('fb.com')) {
      return 'facebook';
    }
    return null;
  };

  const handleAnalyze = async () => {
    if (!socialId.trim()) return;

    setIsAnalyzing(true);
    const platform = detectPlatform(socialId);
    setDetectedPlatform(platform);

    // Simulate AI analysis with timeout
    setTimeout(() => {
      setAnalysisResult({
        profileAnalysis: {
          score: 78,
          strengths: [
            'Consistent posting schedule (3-4 times per week)',
            'High-quality visual content with good lighting',
            'Strong engagement rate (4.2% average)',
            'Clear brand identity and aesthetic'
          ],
          weaknesses: [
            'Low hashtag usage - only 3-5 per post',
            'Missing story highlights for brand categories',
            'Inconsistent caption length and style',
            'Not utilizing Reels enough (only 20% of content)',
            'Limited call-to-action in captions'
          ],
          suggestions: [
            'Increase Reels content to 50% for better reach',
            'Use 15-20 relevant hashtags per post',
            'Post during peak hours: 7-9 AM and 6-8 PM',
            'Create 5-7 story highlights for key topics'
          ]
        },
        contentMood: {
          distribution: [
            { mood: 'Inspirational', percentage: 35, emoji: '✨', color: 'from-yellow-400 to-orange-500' },
            { mood: 'Educational', percentage: 30, emoji: '📚', color: 'from-blue-400 to-blue-600' },
            { mood: 'Entertaining', percentage: 20, emoji: '🎉', color: 'from-purple-400 to-pink-500' },
            { mood: 'Promotional', percentage: 10, emoji: '🎯', color: 'from-green-400 to-green-600' },
            { mood: 'Personal', percentage: 5, emoji: '💭', color: 'from-pink-400 to-red-500' }
          ],
          dominantMood: 'Inspirational',
          recommendation: 'Your content has a great inspirational vibe! Consider adding more entertaining content (Reels, BTS) to increase engagement by 40%.'
        },
        upcomingPosts: [
          {
            day: 'Monday',
            time: '7:30 AM',
            type: 'Reel',
            topic: 'Morning Motivation',
            caption: '🌅 Start your week strong! Here are 3 powerful habits that successful creators do every Monday morning.\n\n1️⃣ Review your weekly goals\n2️⃣ Engage with your community\n3️⃣ Plan your content strategy\n\nWhich habit resonates with you? 💪\n\n#MondayMotivation #ContentCreator #CreatorTips #SocialMediaGrowth #DigitalCreator',
            hashtags: '#MondayMotivation #ContentCreator #CreatorTips'
          },
          {
            day: 'Wednesday',
            time: '6:00 PM',
            type: 'Carousel',
            topic: 'Tutorial',
            caption: '📱 SAVE THIS! The ultimate guide to creating viral content in 2024.\n\nSwipe through to discover the 5-step formula that boosted my engagement by 300%! 🚀\n\nSlide 1: Hook your audience in 3 seconds\nSlide 2: Tell a relatable story\nSlide 3: Provide actionable value\nSlide 4: Use trending audio\nSlide 5: End with a strong CTA\n\nTry this formula and watch your reach explode! 💥\n\n#ContentStrategy #ViralContent #SocialMediaTips #CreatorGrowth #DigitalMarketing',
            hashtags: '#ContentStrategy #ViralContent #SocialMediaTips'
          },
          {
            day: 'Friday',
            time: '8:00 PM',
            type: 'Post',
            topic: 'Behind The Scenes',
            caption: '✨ FRIDAY FEELS! Behind the scenes of my content creation process.\n\nLet me show you what really goes into making content that connects. It\'s not always perfect, but it\'s always real! 💯\n\n🎬 What BTS content do you want to see next?\n\nComment below and I\'ll create it! 👇\n\n#BehindTheScenes #ContentCreation #CreatorLife #FridayVibes #Authentic #RealTalk',
            hashtags: '#BehindTheScenes #ContentCreation #CreatorLife'
          }
        ]
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAnalyze();
    }
  };

  const handleGenerateContentPlan = () => {
    if (!contentPrompt.trim()) return;
    
    setIsGeneratingPlan(true);
    
    setTimeout(() => {
      const plan = {
        title: contentPrompt,
        workflow: [
          {
            step: '1',
            title: 'Research & Ideate',
            icon: '🔍',
            points: [
              'Analyze trending topics in your niche',
              'Study competitor content strategy',
              'Identify audience pain points'
            ]
          },
          {
            step: '2',
            title: 'Content Creation',
            icon: '🎬',
            points: [
              'Script engaging hook (first 3 sec)',
              'Record high-quality visuals',
              'Keep format platform-optimized'
            ]
          },
          {
            step: '3',
            title: 'Edit & Polish',
            icon: '✂️',
            points: [
              'Add transitions & effects',
              'Include trending audio/music',
              'Create eye-catching thumbnails'
            ]
          },
          {
            step: '4',
            title: 'Optimize & Post',
            icon: '⚡',
            points: [
              'Best times: 7-9 AM, 6-8 PM',
              'Use 15-20 relevant hashtags',
              'Craft compelling captions with CTA'
            ]
          },
          {
            step: '5',
            title: 'Engage & Analyze',
            icon: '📊',
            points: [
              'Respond to comments within 1hr',
              'Track performance metrics',
              'Iterate based on insights'
            ]
          }
        ],
        keyTips: [
          { icon: '⚡', tip: 'Consistency > Perfection', color: 'from-yellow-400 to-orange-500' },
          { icon: '🎯', tip: 'Hook in 3 seconds', color: 'from-blue-400 to-purple-500' },
          { icon: '🔥', tip: 'Use trending sounds', color: 'from-red-400 to-pink-500' },
          { icon: '💬', tip: 'Engage authentically', color: 'from-green-400 to-emerald-500' }
        ]
      };
      
      setGeneratedPlan(plan);
      setIsGeneratingPlan(false);
    }, 2000);
  };

  const handleContentKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGenerateContentPlan();
    }
  };

  // Calendar helper functions
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const formatDate = (date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  const getTimeUntilSchedule = (scheduleDate, scheduleTime) => {
    const [hours, minutes] = scheduleTime.split(':').map(Number);
    const scheduledDateTime = new Date(scheduleDate);
    scheduledDateTime.setHours(hours, minutes, 0, 0);

    const now = currentTime;
    const diff = scheduledDateTime - now;

    if (diff <= 0) {
      return { expired: true, display: 'Time passed' };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    let display = '';
    if (days > 0) {
      display = `${days}d ${hrs}h ${mins}m ${secs}s`;
    } else if (hrs > 0) {
      display = `${hrs}h ${mins}m ${secs}s`;
    } else if (mins > 0) {
      display = `${mins}m ${secs}s`;
    } else {
      display = `${secs}s`;
    }

    return { expired: false, display, days, hrs, mins, secs };
  };

  // Indian Languages Data
  const indianLanguages = [
    { code: 'english', name: 'English', native: 'English' },
    { code: 'hindi', name: 'Hindi', native: 'हिन्दी' },
    { code: 'bengali', name: 'Bengali', native: 'বাংলা' },
    { code: 'telugu', name: 'Telugu', native: 'తెలుగు' },
    { code: 'marathi', name: 'Marathi', native: 'मराठी' },
    { code: 'tamil', name: 'Tamil', native: 'தமிழ்' },
    { code: 'gujarati', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'urdu', name: 'Urdu', native: 'اردو' },
    { code: 'kannada', name: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'odia', name: 'Odia', native: 'ଓଡ଼ିଆ' },
    { code: 'malayalam', name: 'Malayalam', native: 'മലയാളം' },
    { code: 'punjabi', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
    { code: 'assamese', name: 'Assamese', native: 'অসমীয়া' },
    { code: 'maithili', name: 'Maithili', native: 'मैथिली' },
    { code: 'santali', name: 'Santali', native: 'ᱥᱟᱱᱛᱟᱲᱤ' },
    { code: 'kashmiri', name: 'Kashmiri', native: 'कॉशुर' },
    { code: 'nepali', name: 'Nepali', native: 'नेपाली' },
    { code: 'sindhi', name: 'Sindhi', native: 'سنڌي' },
    { code: 'konkani', name: 'Konkani', native: 'कोंकणी' },
    { code: 'dogri', name: 'Dogri', native: 'डोगरी' },
    { code: 'manipuri', name: 'Manipuri', native: 'মৈতৈলোন্' },
    { code: 'bodo', name: 'Bodo', native: 'बर\'' },
    { code: 'sanskrit', name: 'Sanskrit', native: 'संस्कृतम्' }
  ];

  // Handle Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setUploadedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Simple OCR text extraction and script generation
  const handleGenerateScript = async () => {
    if (!uploadedImage) {
      alert('Please upload an image first');
      return;
    }

    setIsAnalyzingImage(true);
    setExtractedText('');

    try {
      // Extract text from image using Tesseract OCR
      const result = await Tesseract.recognize(imagePreview, 'eng', {
        logger: (m) => console.log(m)
      });

      const detectedText = result.data.text.trim();
      setExtractedText(detectedText);

      // Generate script based on detected text
      if (detectedText) {
        const script = generateScriptFromText(detectedText, selectedLanguage);
        setGeneratedScript({ text: detectedText, script });
      } else {
        setGeneratedScript({ text: '', script: 'No text detected in image. Please upload an image with visible text.' });
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      alert('Failed to analyze image. Please try again.');
    } finally {
      setIsAnalyzingImage(false);
    }
  };

  // Generate simple script from detected text
  const generateScriptFromText = (text, language) => {
    const words = text.split(/\s+/).filter(w => w.length > 2);
    const keywords = words.slice(0, 5).join(', ');

    const scripts = {
      english: `Hey everyone! Today I'm talking about ${keywords}. ${text.slice(0, 100)}... This is really interesting, check it out!`,
      hindi: `नमस्ते दोस्तों! आज मैं ${keywords} के बारे में बात करूंगा। ${text.slice(0, 80)}... यह बहुत दिलचस्प है!`,
      bengali: `হ্যালো সবাই! আজ আমি ${keywords} সম্পর্কে কথা বলছি। ${text.slice(0, 80)}... এটি সত্যিই আকর্ষণীয়!`,
      tamil: `வணக்கம் நண்பர்களே! இன்று நான் ${keywords} பற்றி பேசுகிறேன். ${text.slice(0, 80)}... இது மிகவும் சுவாரஸ்யமாக உள்ளது!`,
      telugu: `హలో అందరికీ! నేను ఈరోజు ${keywords} గురించి మాట్లాడుతున్నాను। ${text.slice(0, 80)}... ఇది చాలా ఆసక్తికరంగా ఉంది!`
    };

    return scripts[language] || scripts.english;
  };

  // Handle thumbnail image upload
  const handleThumbnailImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle video upload
  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 100MB for 1 minute video)
      if (file.size > 100 * 1024 * 1024) {
        alert('File size too large! Please upload a video under 100MB (approximately 1 minute).');
        return;
      }
      
      // Check if it's a video file
      if (!file.type.startsWith('video/')) {
        alert('Please upload a valid video file (MP4, MOV, AVI, etc.)');
        return;
      }

      setUploadedVideo(file);
      
      // Create video preview
      const videoURL = URL.createObjectURL(file);
      setVideoPreview(videoURL);
      setVideoAnalysisResult(null);
      setDetectedMoments([]);
    }
  };

  // AI Video Analysis
  const handleAnalyzeVideo = async () => {
    if (!uploadedVideo) {
      alert('Please upload a video first!');
      return;
    }

    setIsAnalyzingVideo(true);
    setVideoAnalysisProgress(0);

    // Simulate AI analysis with multiple detection models
    const analysisSteps = [
      { progress: 20, message: '🎥 Loading video frames...' },
      { progress: 40, message: '😊 Detecting facial expressions...' },
      { progress: 60, message: '🤸 Analyzing body language...' },
      { progress: 80, message: '🌍 Understanding environment...' },
      { progress: 100, message: '✅ Analysis complete!' }
    ];

    for (const step of analysisSteps) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setVideoAnalysisProgress(step.progress);
    }

    // Generate realistic AI analysis results
    const moments = [
      {
        id: 1,
        timestamp: '0:03',
        emotion: 'Happy',
        confidence: 94,
        description: 'Person smiling with eyes wide open',
        bodyLanguage: 'Open posture, relaxed shoulders',
        environment: 'Well-lit indoor setting',
        color: 'green',
        icon: '😊'
      },
      {
        id: 2,
        timestamp: '0:12',
        emotion: 'Surprised',
        confidence: 89,
        description: 'Raised eyebrows, mouth slightly open',
        bodyLanguage: 'Sudden head movement, hands gesture',
        environment: 'Same location, stable lighting',
        color: 'yellow',
        icon: '😲'
      },
      {
        id: 3,
        timestamp: '0:24',
        emotion: 'Focused',
        confidence: 91,
        description: 'Concentrated expression, direct eye contact',
        bodyLanguage: 'Leaning forward, engaged posture',
        environment: 'Background slightly blurred',
        color: 'blue',
        icon: '🎯'
      },
      {
        id: 4,
        timestamp: '0:38',
        emotion: 'Excited',
        confidence: 87,
        description: 'Wide smile, animated facial features',
        bodyLanguage: 'Dynamic hand movements, energetic',
        environment: 'High energy atmosphere',
        color: 'orange',
        icon: '🤩'
      },
      {
        id: 5,
        timestamp: '0:47',
        emotion: 'Sad',
        confidence: 82,
        description: 'Downturned mouth, low eyebrows',
        bodyLanguage: 'Slumped shoulders, minimal movement',
        environment: 'Dimmer lighting, quieter scene',
        color: 'gray',
        icon: '😔'
      },
      {
        id: 6,
        timestamp: '0:56',
        emotion: 'Confident',
        confidence: 93,
        description: 'Strong eye contact, firm expression',
        bodyLanguage: 'Upright posture, assertive gestures',
        environment: 'Professional setting visible',
        color: 'purple',
        icon: '💪'
      }
    ];

    setDetectedMoments(moments);
    setVideoAnalysisResult({
      duration: '1:00',
      totalFrames: 1800,
      framesAnalyzed: 1800,
      dominantEmotion: 'Happy',
      emotionDistribution: {
        happy: 35,
        focused: 25,
        excited: 20,
        surprised: 10,
        confident: 7,
        sad: 3
      },
      overallMood: 'Positive and Engaging',
      keyInsights: [
        'High engagement throughout the video',
        'Consistent positive body language',
        'Professional environment maintained',
        'Clear facial expressions detected',
        'Good lighting conditions for analysis'
      ],
      recommendations: [
        'The 0:03 moment (Happy) is perfect for thumbnail',
        'Use 0:24 moment (Focused) for serious content',
        'Excited expression at 0:38 great for intros',
        'Consider editing out the sad moment at 0:47'
      ]
    });

    setIsAnalyzingVideo(false);
  };

  // Generate thumbnail
  const handleGenerateThumbnail = () => {
    if (!thumbnailText.trim()) {
      alert('Please enter text for your thumbnail');
      return;
    }

    const colorSchemes = {
      blue: { 
        bg: 'from-blue-600 via-indigo-600 to-purple-700', 
        text: 'text-white', 
        accent: 'bg-yellow-400',
        overlay: 'from-blue-500/20 to-purple-500/20'
      },
      red: { 
        bg: 'from-red-600 via-pink-600 to-rose-700', 
        text: 'text-white', 
        accent: 'bg-yellow-300',
        overlay: 'from-red-500/20 to-pink-500/20'
      },
      green: { 
        bg: 'from-green-600 via-emerald-600 to-teal-700', 
        text: 'text-white', 
        accent: 'bg-orange-400',
        overlay: 'from-green-500/20 to-teal-500/20'
      },
      purple: { 
        bg: 'from-purple-600 via-fuchsia-600 to-pink-600', 
        text: 'text-white', 
        accent: 'bg-yellow-300',
        overlay: 'from-purple-500/20 to-pink-500/20'
      },
      dark: { 
        bg: 'from-gray-900 via-gray-800 to-black', 
        text: 'text-yellow-400', 
        accent: 'bg-red-500',
        overlay: 'from-gray-700/20 to-gray-900/20'
      },
      orange: { 
        bg: 'from-orange-600 via-red-600 to-pink-600', 
        text: 'text-white', 
        accent: 'bg-yellow-300',
        overlay: 'from-orange-500/20 to-red-500/20'
      },
      cyber: {
        bg: 'from-cyan-500 via-blue-600 to-purple-700',
        text: 'text-cyan-100',
        accent: 'bg-pink-500',
        overlay: 'from-cyan-500/30 to-purple-500/30'
      },
      sunset: {
        bg: 'from-yellow-500 via-orange-500 to-red-600',
        text: 'text-white',
        accent: 'bg-pink-400',
        overlay: 'from-yellow-500/20 to-red-500/20'
      },
      neon: {
        bg: 'from-pink-500 via-purple-600 to-indigo-700',
        text: 'text-yellow-300',
        accent: 'bg-cyan-400',
        overlay: 'from-pink-500/30 to-indigo-500/30'
      }
    };

    const fontStyles = {
      sans: 'font-sans',
      serif: 'font-serif',
      mono: 'font-mono'
    };

    setGeneratedThumbnail({
      text: thumbnailText,
      subtext: thumbnailSubtext,
      style: thumbnailStyle,
      colors: colorSchemes[thumbnailColor],
      font: fontStyles[thumbnailFont],
      emoji: thumbnailEmoji,
      effect: thumbnailEffect,
      layout: thumbnailLayout,
      template: thumbnailTemplate,
      border: thumbnailBorder,
      icon: thumbnailIcon,
      image: thumbnailImage,
      textPosition: thumbnailTextPosition
    });
  };

  // Removed complex generateScriptByLanguage - using simple text-based generation now

  const handleDateSelect = (day) => {
    const selected = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(selected);
    setShowScheduleForm(true);
    setScheduleDescription('');
    setScheduleTime('09:00');
  };

  const handleSaveSchedule = () => {
    if (!selectedDate || !scheduleDescription.trim()) return;

    const scheduleData = {
      id: Date.now(),
      date: selectedDate,
      formattedDate: formatDate(selectedDate),
      description: scheduleDescription,
      time: scheduleTime,
      savedAt: new Date()
    };

    setSavedSchedules(prev => [scheduleData, ...prev]);
    
    // Show notification
    setNotificationData(scheduleData);
    setShowNotification(true);

    // Hide notification after 5 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 5000);

    // Set up 5-minute recurring reminder
    const intervalId = setInterval(() => {
      setNotificationData(scheduleData);
      setShowNotification(true);
      setTimeout(() => {
        setShowNotification(false);
      }, 5000);
    }, 5 * 60 * 1000); // 5 minutes

    // Store interval ID to clear later if needed
    setReminderIntervals(prev => ({
      ...prev,
      [scheduleData.id]: intervalId
    }));

    // Reset form
    setShowScheduleForm(false);
    setScheduleDescription('');
    setScheduleTime('09:00');
  };

  const handleDeleteSchedule = (scheduleId) => {
    // Clear reminder interval
    if (reminderIntervals[scheduleId]) {
      clearInterval(reminderIntervals[scheduleId]);
      setReminderIntervals(prev => {
        const newIntervals = { ...prev };
        delete newIntervals[scheduleId];
        return newIntervals;
      });
    }
    
    // Remove from saved schedules
    setSavedSchedules(prev => prev.filter(s => s.id !== scheduleId));
  };

  const changeMonth = (direction) => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 w-full min-h-screen relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-blue-300 to-purple-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-pink-300 to-orange-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-br from-indigo-300 to-blue-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(99, 102, 241, 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        ></div>
      </div>

      <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide mb-3 block">
            AI-Powered Analysis
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Profile Intelligence
            <span className="text-gradient"> & Insights</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get deep insights about your social media profile with AI-powered analysis
          </p>
        </div>

        {/* Input Card */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-indigo-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <FaSearch className="text-white text-xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Enter Your Profile</h3>
                <p className="text-sm text-gray-600">Instagram or Facebook ID/URL</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={socialId}
                  onChange={(e) => setSocialId(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="@username or profile URL"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none text-gray-900 font-medium transition-all"
                />
                {detectedPlatform && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    {detectedPlatform === 'instagram' ? (
                      <FaInstagram className="text-pink-600 text-2xl" />
                    ) : (
                      <FaFacebook className="text-blue-600 text-2xl" />
                    )}
                  </div>
                )}
              </div>
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !socialId.trim()}
                className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <FaSearch />
                    Analyze
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Analysis Results */}
        {analysisResult && (
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6 animate-fade-in">
            {/* Card 1: Profile Analysis */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-blue-100 hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <FaChartLine className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Profile Analysis</h3>
                  <p className="text-sm text-gray-600">Deep dive into your metrics</p>
                </div>
              </div>

              {/* Score */}
              <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                <div className="text-center">
                  <div className="text-5xl font-black text-blue-600 mb-2">
                    {analysisResult.profileAnalysis.score}
                    <span className="text-2xl">/100</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-700">Profile Score</p>
                </div>
              </div>

              {/* Strengths */}
              <div className="mb-4">
                <h4 className="font-bold text-green-600 mb-2 flex items-center gap-2">
                  <FaCheckCircle /> Strengths
                </h4>
                <ul className="space-y-2">
                  {analysisResult.profileAnalysis.strengths.map((strength, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">✓</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="mb-4">
                <h4 className="font-bold text-red-600 mb-2">⚠️ Areas to Improve</h4>
                <ul className="space-y-2">
                  {analysisResult.profileAnalysis.weaknesses.map((weakness, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suggestions */}
              <div className="p-4 bg-blue-50 rounded-xl">
                <h4 className="font-bold text-blue-600 mb-2">💡 Quick Wins</h4>
                <ul className="space-y-1">
                  {analysisResult.profileAnalysis.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="text-xs text-gray-700">
                      → {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Card 2: Content Mood Analysis */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-purple-100 hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <FaLightbulb className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Content Mood</h3>
                  <p className="text-sm text-gray-600">Emotional analysis</p>
                </div>
              </div>

              {/* Dominant Mood */}
              <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl text-center">
                <div className="text-4xl mb-2">✨</div>
                <h4 className="font-bold text-lg text-gray-900">{analysisResult.contentMood.dominantMood}</h4>
                <p className="text-xs text-gray-600">Your primary content vibe</p>
              </div>

              {/* Mood Distribution */}
              <div className="space-y-3 mb-4">
                {analysisResult.contentMood.distribution.map((mood, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <span className="text-lg">{mood.emoji}</span>
                        {mood.mood}
                      </span>
                      <span className="text-sm font-bold text-gray-900">{mood.percentage}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${mood.color} rounded-full transition-all duration-500`}
                        style={{ width: `${mood.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendation */}
              <div className="p-4 bg-purple-50 rounded-xl">
                <h4 className="font-bold text-purple-600 mb-2">💜 Recommendation</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {analysisResult.contentMood.recommendation}
                </p>
              </div>
            </div>

            {/* Card 3: Post Schedule with Calendar */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-green-100 hover:shadow-2xl transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <FaCalendarAlt className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">Post Schedule</h3>
                  <p className="text-sm text-gray-600">Plan your content calendar</p>
                </div>
                <button
                  onClick={() => setShowCalendar(!showCalendar)}
                  className="px-3 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg text-xs font-semibold hover:shadow-lg transition-all flex items-center gap-2"
                >
                  <FaCalendarAlt />
                  {showCalendar ? 'Hide' : 'Calendar'}
                </button>
              </div>

              {/* Calendar Section */}
              {showCalendar && (
                <div className="mb-4 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 animate-fade-in">
                  {/* Calendar Header */}
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => changeMonth(-1)}
                      className="p-2 hover:bg-green-200 rounded-lg transition-all font-bold text-lg"
                    >
                      ←
                    </button>
                    <h4 className="font-bold text-gray-900 text-lg">
                      {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </h4>
                    <button
                      onClick={() => changeMonth(1)}
                      className="p-2 hover:bg-green-200 rounded-lg transition-all font-bold text-lg"
                    >
                      →
                    </button>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1 mb-3">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                      <div key={i} className="text-center text-xs font-bold text-gray-600 p-2">
                        {day}
                      </div>
                    ))}
                    {(() => {
                      const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);
                      const days = [];
                      
                      // Empty cells before first day
                      for (let i = 0; i < firstDay; i++) {
                        days.push(<div key={`empty-${i}`} className="p-2"></div>);
                      }
                      
                      // Days of month
                      for (let day = 1; day <= daysInMonth; day++) {
                        const isSelected = selectedDate && 
                          selectedDate.getDate() === day && 
                          selectedDate.getMonth() === currentMonth.getMonth() &&
                          selectedDate.getFullYear() === currentMonth.getFullYear();
                        
                        const isToday = new Date().getDate() === day && 
                          new Date().getMonth() === currentMonth.getMonth() &&
                          new Date().getFullYear() === currentMonth.getFullYear();
                        
                        days.push(
                          <button
                            key={day}
                            onClick={() => handleDateSelect(day)}
                            className={`p-2 text-xs font-semibold rounded-lg transition-all hover:scale-110 ${
                              isSelected 
                                ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg scale-110' 
                                : isToday
                                ? 'bg-green-200 text-green-800'
                                : 'hover:bg-green-100 text-gray-700'
                            }`}
                          >
                            {day}
                          </button>
                        );
                      }
                      
                      return days;
                    })()}
                  </div>
                </div>
              )}

              {/* Schedule Input Form */}
              {showScheduleForm && selectedDate && (
                <div className="mb-4 p-5 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-300 animate-bounce-in">
                  <div className="flex items-center gap-2 mb-4">
                    <FaCheck className="text-green-600 text-lg" />
                    <h4 className="font-bold text-gray-900 text-lg">
                      {formatDate(selectedDate)}
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {/* Description Input */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        What will you post? 📝
                      </label>
                      <textarea
                        value={scheduleDescription}
                        onChange={(e) => setScheduleDescription(e.target.value)}
                        placeholder="E.g., Morning motivation reel about productivity tips..."
                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-500 text-sm resize-none"
                        rows="3"
                      />
                    </div>

                    {/* Time Input */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Posting Time ⏰
                      </label>
                      <input
                        type="time"
                        value={scheduleTime}
                        onChange={(e) => setScheduleTime(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:border-green-500 text-sm font-semibold"
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={handleSaveSchedule}
                        disabled={!scheduleDescription.trim()}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl text-sm font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <FaPlus />
                        Save Schedule
                      </button>
                      <button
                        onClick={() => {
                          setShowScheduleForm(false);
                          setSelectedDate(null);
                        }}
                        className="px-4 py-3 bg-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-300 transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Saved Schedules */}
              {savedSchedules.length > 0 ? (
                <div>
                  <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <FaClock className="text-green-600" />
                    Your Scheduled Posts ({savedSchedules.length})
                  </h4>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {savedSchedules.map((schedule) => (
                      <div key={schedule.id} className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200 animate-slide-in hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <FaCalendarAlt className="text-green-600" />
                              <span className="text-sm font-bold text-green-700">{schedule.formattedDate}</span>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <FaClock className="text-gray-600 text-xs" />
                              <span className="text-xs font-bold text-gray-600">{schedule.time}</span>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed mb-3">
                              {schedule.description}
                            </p>
                            {/* Live Timer */}
                            {(() => {
                              const timeInfo = getTimeUntilSchedule(schedule.date, schedule.time);
                              const getTimerColor = () => {
                                if (timeInfo.expired) return 'text-red-600 bg-red-50';
                                if (timeInfo.days > 0) return 'text-green-600 bg-green-50';
                                if (timeInfo.hrs >= 1) return 'text-yellow-600 bg-yellow-50';
                                return 'text-red-600 bg-red-50';
                              };
                              return (
                                <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg font-bold text-sm ${getTimerColor()}`}>
                                  <FaClock className={timeInfo.expired ? 'animate-pulse' : ''} />
                                  {timeInfo.expired ? (
                                    <span>⏰ {timeInfo.display}</span>
                                  ) : (
                                    <span>⏱️ {timeInfo.display} remaining</span>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                          <button
                            onClick={() => handleDeleteSchedule(schedule.id)}
                            className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-all"
                            title="Delete Schedule"
                          >
                            <FaTimes />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 pt-3 border-t border-green-200">
                          <div className="flex-1 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"></div>
                          <span className="text-xs text-gray-500 font-medium">Reminder: Every 5 min</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <FaCalendarAlt className="text-green-600 text-2xl" />
                  </div>
                  <p className="text-gray-600 text-sm">No schedules yet. Select a date to get started!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Notification Popup */}
        {showNotification && notificationData && (
          <div className="fixed top-20 right-6 z-50 animate-slide-in-right">
            <div className="bg-white rounded-2xl shadow-2xl border-2 border-green-300 p-5 w-80 animate-bounce-in">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse">
                  <FaBell className="text-white text-xl" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                    Reminder! 🔔
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-bold text-green-600">{notificationData.formattedDate}</span> at {notificationData.time}
                  </p>
                  <p className="text-xs text-gray-700 mb-3 bg-green-50 p-2 rounded-lg">
                    {notificationData.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <FaClock className="text-green-500" />
                    <span>Next reminder in 5 minutes</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowNotification(false)}
                  className="text-gray-400 hover:text-gray-600 transition-all"
                >
                  <FaTimes />
                </button>
              </div>
              
              {/* Progress bar animation */}
              <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-progress"></div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!analysisResult && !isAnalyzing && (
          <div className="max-w-2xl mx-auto text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaSearch className="text-4xl text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Ready to Analyze?</h3>
            <p className="text-gray-600">
              Enter your Instagram or Facebook profile to get instant AI-powered insights about your content strategy, engagement patterns, and growth opportunities.
            </p>
          </div>
        )}

        {/* Divider */}
        <div className="my-16 max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-indigo-300 to-transparent"></div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg border-2 border-indigo-100">
              <FaMagic className="text-indigo-600" />
              <span className="font-bold text-gray-700">AI Content Planner</span>
            </div>
            <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-indigo-300 to-transparent"></div>
          </div>
        </div>

        {/* AI Content Planner Section */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
              Generate Your 
              <span className="text-gradient"> Content Strategy</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get a personalized step-by-step content plan powered by AI
            </p>
          </div>

          {/* Input Card */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDMwaDJ2MmgtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50"></div>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm shadow-xl">
                  <FaMagic className="text-3xl text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">AI Strategy Generator</h3>
                  <p className="text-white/90 text-sm font-medium">Create your winning content roadmap in seconds</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={contentPrompt}
                  onChange={(e) => setContentPrompt(e.target.value)}
                  onKeyPress={handleContentKeyPress}
                  placeholder="e.g., 'Instagram reels for tech creators' or 'YouTube growth strategy'"
                  className="flex-1 px-6 py-4 rounded-2xl bg-white/20 backdrop-blur-md border-2 border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white/60 focus:bg-white/25 text-base font-medium transition-all"
                  disabled={isGeneratingPlan}
                />
                <button
                  onClick={handleGenerateContentPlan}
                  disabled={isGeneratingPlan || !contentPrompt.trim()}
                  className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-white/95 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-base shadow-2xl"
                >
                  {isGeneratingPlan ? (
                    <>
                      <FaSpinner className="animate-spin text-xl" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <FaMagic className="text-xl" />
                      <span>Generate</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Generated Content Plan */}
          {generatedPlan && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-indigo-100 animate-fade-in">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaRocket className="text-white text-2xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{generatedPlan.title}</h3>
                  <p className="text-sm text-gray-600">Your Step-by-Step Success Blueprint</p>
                </div>
              </div>
              
              {/* Workflow Steps */}
              <div className="grid md:grid-cols-5 gap-4 mb-8">
                {generatedPlan.workflow.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-5 border-2 border-indigo-200 hover:shadow-xl hover:scale-105 transition-all h-full">
                      <div className="flex items-center gap-2 mb-4">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-sm font-bold flex items-center justify-center shadow-md">
                          {step.step}
                        </span>
                        <span className="text-2xl">{step.icon}</span>
                      </div>
                      
                      <h4 className="font-bold text-indigo-700 text-base mb-3">{step.title}</h4>
                      
                      <ul className="space-y-2">
                        {step.points.map((point, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                            <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                            <span className="leading-snug">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Arrow between steps - desktop only */}
                    {idx < generatedPlan.workflow.length - 1 && (
                      <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                        <div className="w-4 h-4 bg-indigo-400 rounded-full flex items-center justify-center">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M5 12h14m-7-7l7 7-7 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Key Tips */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-200">
                <h4 className="font-bold text-gray-900 mb-4 text-lg flex items-center gap-2">
                  <span className="text-2xl">💡</span> Key Success Tips
                </h4>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {generatedPlan.keyTips.map((tip, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tip.color} flex items-center justify-center text-xl shadow-md`}>
                        {tip.icon}
                      </div>
                      <span className="text-sm font-bold text-gray-700">{tip.tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Empty State for Content Planner */}
          {!generatedPlan && !isGeneratingPlan && (
            <div className="bg-white rounded-3xl shadow-xl p-12 border-2 border-indigo-100 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaMagic className="text-4xl text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Create Your Content Plan</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Describe your content goals and niche above, and let AI generate a complete strategy tailored to your needs.
              </p>
            </div>
          )}
        </div>

        {/* Script Writing Section */}
        <div className="max-w-7xl mx-auto mb-12 relative">
          {/* Script Writing Background */}
          <div className="absolute inset-0 -z-10 opacity-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl"></div>
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            ></div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
              AI Script
              <span className="text-gradient"> Writing from Images</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload images with text - AI extracts and generates scripts in 20+ Indian languages
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Side - Input Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-indigo-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaFileAlt className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Upload & Analyze</h3>
                  <p className="text-sm text-gray-600">Upload image and select language</p>
                </div>
              </div>

              {/* Image Upload Area */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Upload Image</label>
                <div className="relative">
                  <input
                    type="file"
                    id="imageInput"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  
                  {!imagePreview ? (
                    <label
                      htmlFor="imageInput"
                      className="block w-full h-64 border-3 border-dashed border-indigo-300 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 hover:border-indigo-500 transition-all cursor-pointer"
                    >
                      <div className="flex flex-col items-center justify-center h-full text-center p-6">
                        <FaFileImage className="text-6xl text-indigo-400 mb-4" />
                        <p className="text-lg font-bold text-gray-700 mb-2">Click to Upload Image</p>
                        <p className="text-sm text-gray-500">PNG, JPG, JPEG up to 10MB</p>
                      </div>
                    </label>
                  ) : (
                    <div className="relative group">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-64 object-cover rounded-2xl border-2 border-indigo-200"
                      />
                      <button
                        onClick={() => {
                          setUploadedImage(null);
                          setImagePreview(null);
                          setGeneratedScript(null);
                        }}
                        className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Language Selection */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <FaLanguage className="text-indigo-600" />
                  Select Script Language
                </label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-indigo-200 rounded-xl focus:outline-none focus:border-indigo-500 text-sm font-semibold bg-white"
                >
                  {indianLanguages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name} ({lang.native})
                    </option>
                  ))}
                </select>
              </div>

              {/* Generate Button */}
              <div 
                onClick={() => {
                  if (!uploadedImage || isAnalyzingImage) return;
                  handleGenerateScript();
                }}
                className={`w-full py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3 cursor-pointer ${(!uploadedImage || isAnalyzingImage) ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isAnalyzingImage ? (
                  <>
                    <FaSpinner className="animate-spin text-xl" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <FaMagic className="text-xl" />
                    <span>Generate Script</span>
                  </>
                )}
              </div>
            </div>

            {/* Right Side - Script Output Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-purple-100">
              {generatedScript ? (
                <div className="animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <FaCheckCircle className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Generated Script</h3>
                      <p className="text-sm text-gray-600">Based on extracted text</p>
                    </div>
                  </div>

                  {/* Extracted Text */}
                  {generatedScript.text && (
                    <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
                      <h4 className="font-bold text-blue-700 mb-3 flex items-center gap-2">
                        <span className="text-xl">📝</span> Extracted Text
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap max-h-32 overflow-y-auto">
                        {generatedScript.text || 'No text found in image'}
                      </p>
                    </div>
                  )}

                  {/* Generated Script */}
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 mb-6">
                    <h4 className="font-bold text-purple-700 mb-4 flex items-center gap-2">
                      <span className="text-xl">✨</span> Your Script
                    </h4>
                    <p className="text-base text-gray-800 leading-relaxed">{generatedScript.script}</p>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(generatedScript.script);
                      alert('Script copied to clipboard!');
                    }}
                    className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <FaCheck />
                    Copy Script
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-6">
                    <FaFileAlt className="text-4xl text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Your Script Will Appear Here</h3>
                  <p className="text-gray-600 max-w-sm">
                    Upload an image with text, select your language, and click generate to see your AI-powered script.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Thumbnail Maker Section */}
        <div className="max-w-7xl mx-auto mb-12 relative">
          {/* Thumbnail Maker Background */}
          <div className="absolute inset-0 -z-10 opacity-20">
            <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-orange-400 to-red-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full blur-3xl"></div>
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.08'%3E%3Cpath d='M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            ></div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
              AI Thumbnail
              <span className="text-gradient"> Designer Pro</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Create professional YouTube thumbnails with advanced customization - fonts, effects, layouts & more
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Side - Input Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-orange-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaFileImage className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Design Studio</h3>
                  <p className="text-sm text-gray-600">Customize every detail</p>
                </div>
              </div>

              {/* Main Text Input */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Main Text</label>
                <input
                  type="text"
                  value={thumbnailText}
                  onChange={(e) => setThumbnailText(e.target.value)}
                  placeholder="e.g., How I Made $10,000!"
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500 text-base font-semibold"
                  maxLength={50}
                />
                <p className="text-xs text-gray-500 mt-2">{thumbnailText.length}/50 characters</p>
              </div>

              {/* Subtext Input */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Subtext (Optional)</label>
                <input
                  type="text"
                  value={thumbnailSubtext}
                  onChange={(e) => setThumbnailSubtext(e.target.value)}
                  placeholder="e.g., In 30 Days!"
                  className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:border-orange-500 text-sm"
                  maxLength={30}
                />
              </div>

              {/* Emoji Picker */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Add Emoji</label>
                <div className="grid grid-cols-8 gap-2">
                  {['🔥', '💰', '🚀', '⚡', '💎', '🎯', '👑', '✨', '💪', '🌟', '❤️', '😱', '🤑', '💯', '🎉', '👀'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => setThumbnailEmoji(thumbnailEmoji === emoji ? '' : emoji)}
                      className={`text-2xl p-2 rounded-lg transition-all hover:scale-110 ${thumbnailEmoji === emoji ? 'bg-orange-100 ring-2 ring-orange-500' : 'bg-gray-50 hover:bg-gray-100'}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Background Templates */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Background Template</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'modern', label: 'Modern', icon: '✨' },
                    { value: 'geometric', label: 'Geometric', icon: '🔷' },
                    { value: 'waves', label: 'Waves', icon: '🌊' },
                    { value: 'dots', label: 'Dots', icon: '⚪' },
                    { value: 'stripes', label: 'Stripes', icon: '📊' },
                    { value: 'hexagon', label: 'Hexagon', icon: '⬡' },
                    { value: 'circles', label: 'Circles', icon: '⭕' },
                    { value: 'abstract', label: 'Abstract', icon: '🎨' }
                  ].map((template) => (
                    <button
                      key={template.value}
                      onClick={() => setThumbnailTemplate(template.value)}
                      className={`py-3 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${thumbnailTemplate === template.value ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      <span>{template.icon}</span>
                      <span>{template.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Border Style */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Border Style</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setThumbnailBorder('none')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailBorder === 'none' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    None
                  </button>
                  <button
                    onClick={() => setThumbnailBorder('solid')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all border-4 ${thumbnailBorder === 'solid' ? 'bg-orange-600 text-white border-orange-800' : 'bg-gray-100 text-gray-700 border-gray-400 hover:bg-gray-200'}`}
                  >
                    Solid
                  </button>
                  <button
                    onClick={() => setThumbnailBorder('glow')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailBorder === 'glow' ? 'bg-orange-600 text-white shadow-lg shadow-orange-400' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Glow
                  </button>
                  <button
                    onClick={() => setThumbnailBorder('double')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailBorder === 'double' ? 'bg-orange-600 text-white ring-4 ring-orange-300' : 'bg-gray-100 text-gray-700 ring-2 ring-gray-300 hover:bg-gray-200'}`}
                  >
                    Double
                  </button>
                  <button
                    onClick={() => setThumbnailBorder('gradient')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailBorder === 'gradient' ? 'bg-orange-600 text-white' : 'bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 text-white hover:opacity-80'}`}
                  >
                    Gradient
                  </button>
                  <button
                    onClick={() => setThumbnailBorder('neon')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailBorder === 'neon' ? 'bg-orange-600 text-white shadow-lg shadow-cyan-400' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Neon
                  </button>
                </div>
              </div>

              {/* Icon Selection */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Add Icon</label>
                <div className="grid grid-cols-6 gap-2">
                  {['💡', '🎬', '📱', '💻', '🎮', '🏆', '⭐', '🔔', '📸', '🎵', '🎤', '📺'].map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setThumbnailIcon(thumbnailIcon === icon ? '' : icon)}
                      className={`text-3xl p-2 rounded-lg transition-all hover:scale-110 ${thumbnailIcon === icon ? 'bg-orange-100 ring-2 ring-orange-500' : 'bg-gray-50 hover:bg-gray-100'}`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Image Upload */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Upload Background Image (Optional)</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleThumbnailImageUpload}
                    className="hidden"
                    id="thumbnail-image-upload"
                  />
                  <label
                    htmlFor="thumbnail-image-upload"
                    className="flex items-center justify-center gap-3 py-4 px-6 border-2 border-dashed border-orange-300 rounded-xl cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-all"
                  >
                    {thumbnailImage ? (
                      <div className="flex items-center gap-3">
                        <img src={thumbnailImage} alt="Preview" className="w-16 h-16 rounded-lg object-cover" />
                        <div className="text-left">
                          <p className="text-sm font-bold text-gray-900">Image Selected</p>
                          <p className="text-xs text-gray-500">Click to change</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <FaFileImage className="text-2xl text-orange-500" />
                        <div className="text-left">
                          <p className="text-sm font-bold text-gray-900">Upload Image</p>
                          <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                        </div>
                      </>
                    )}
                  </label>
                  {thumbnailImage && (
                    <button
                      onClick={() => setThumbnailImage(null)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
                    >
                      <FaTimes className="text-xs" />
                    </button>
                  )}
                </div>
              </div>

              {/* Text Position */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Text Position</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'top', label: 'Top' },
                    { value: 'center', label: 'Center' },
                    { value: 'bottom', label: 'Bottom' }
                  ].map((position) => (
                    <button
                      key={position.value}
                      onClick={() => setThumbnailTextPosition(position.value)}
                      className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailTextPosition === position.value ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      {position.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Selection */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Font Style</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setThumbnailFont('sans')}
                    className={`py-3 px-4 rounded-xl font-sans font-bold transition-all ${thumbnailFont === 'sans' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Sans
                  </button>
                  <button
                    onClick={() => setThumbnailFont('serif')}
                    className={`py-3 px-4 rounded-xl font-serif font-bold transition-all ${thumbnailFont === 'serif' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Serif
                  </button>
                  <button
                    onClick={() => setThumbnailFont('mono')}
                    className={`py-3 px-4 rounded-xl font-mono font-bold transition-all ${thumbnailFont === 'mono' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Mono
                  </button>
                </div>
              </div>

              {/* Text Style */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Text Effect</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setThumbnailStyle('bold')}
                    className={`py-3 px-4 rounded-xl font-bold transition-all ${thumbnailStyle === 'bold' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Bold
                  </button>
                  <button
                    onClick={() => setThumbnailStyle('outline')}
                    className={`py-3 px-4 rounded-xl font-bold transition-all ${thumbnailStyle === 'outline' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Outline
                  </button>
                  <button
                    onClick={() => setThumbnailStyle('shadow')}
                    className={`py-3 px-4 rounded-xl font-bold transition-all ${thumbnailStyle === 'shadow' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Shadow
                  </button>
                  <button
                    onClick={() => setThumbnailStyle('3d')}
                    className={`py-3 px-4 rounded-xl font-bold transition-all ${thumbnailStyle === '3d' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    3D
                  </button>
                </div>
              </div>

              {/* Layout Selection */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Layout</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setThumbnailLayout('center')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailLayout === 'center' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Center
                  </button>
                  <button
                    onClick={() => setThumbnailLayout('left')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailLayout === 'left' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Left
                  </button>
                  <button
                    onClick={() => setThumbnailLayout('split')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailLayout === 'split' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Split
                  </button>
                </div>
              </div>

              {/* Background Effect */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Background Effect</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setThumbnailEffect('gradient')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailEffect === 'gradient' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Gradient
                  </button>
                  <button
                    onClick={() => setThumbnailEffect('particles')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailEffect === 'particles' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Particles
                  </button>
                  <button
                    onClick={() => setThumbnailEffect('rays')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailEffect === 'rays' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Rays
                  </button>
                  <button
                    onClick={() => setThumbnailEffect('geometric')}
                    className={`py-3 px-4 rounded-xl font-bold text-xs transition-all ${thumbnailEffect === 'geometric' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    Geometric
                  </button>
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Color Theme</label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setThumbnailColor('blue')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center text-white text-xs font-bold ${thumbnailColor === 'blue' ? 'ring-4 ring-blue-300' : ''}`}
                  >
                    Blue
                  </button>
                  <button
                    onClick={() => setThumbnailColor('red')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-red-600 via-pink-600 to-rose-700 flex items-center justify-center text-white text-xs font-bold ${thumbnailColor === 'red' ? 'ring-4 ring-red-300' : ''}`}
                  >
                    Red
                  </button>
                  <button
                    onClick={() => setThumbnailColor('green')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-green-600 via-emerald-600 to-teal-700 flex items-center justify-center text-white text-xs font-bold ${thumbnailColor === 'green' ? 'ring-4 ring-green-300' : ''}`}
                  >
                    Green
                  </button>
                  <button
                    onClick={() => setThumbnailColor('purple')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 flex items-center justify-center text-white text-xs font-bold ${thumbnailColor === 'purple' ? 'ring-4 ring-purple-300' : ''}`}
                  >
                    Purple
                  </button>
                  <button
                    onClick={() => setThumbnailColor('dark')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-gray-900 via-gray-800 to-black flex items-center justify-center text-yellow-400 text-xs font-bold ${thumbnailColor === 'dark' ? 'ring-4 ring-gray-500' : ''}`}
                  >
                    Dark
                  </button>
                  <button
                    onClick={() => setThumbnailColor('orange')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 flex items-center justify-center text-white text-xs font-bold ${thumbnailColor === 'orange' ? 'ring-4 ring-orange-300' : ''}`}
                  >
                    Orange
                  </button>
                  <button
                    onClick={() => setThumbnailColor('cyber')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 flex items-center justify-center text-white text-xs font-bold ${thumbnailColor === 'cyber' ? 'ring-4 ring-cyan-300' : ''}`}
                  >
                    Cyber
                  </button>
                  <button
                    onClick={() => setThumbnailColor('sunset')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600 flex items-center justify-center text-white text-xs font-bold ${thumbnailColor === 'sunset' ? 'ring-4 ring-yellow-300' : ''}`}
                  >
                    Sunset
                  </button>
                  <button
                    onClick={() => setThumbnailColor('neon')}
                    className={`h-14 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-700 flex items-center justify-center text-yellow-300 text-xs font-bold ${thumbnailColor === 'neon' ? 'ring-4 ring-pink-300' : ''}`}
                  >
                    Neon
                  </button>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerateThumbnail}
                disabled={!thumbnailText.trim()}
                className="w-full py-4 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaMagic className="text-xl" />
                <span>Generate Thumbnail</span>
              </button>
            </div>

            {/* Right Side - Preview Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-orange-100">
              {generatedThumbnail ? (
                <div className="animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <FaCheckCircle className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Your Thumbnail</h3>
                      <p className="text-sm text-gray-600">1280 x 720 (YouTube Standard)</p>
                    </div>
                  </div>

                  {/* Thumbnail Preview */}
                  <div className="mb-6">
                    <div className={`w-full aspect-video bg-gradient-to-br ${generatedThumbnail.colors.bg} rounded-xl p-8 flex 
                      ${generatedThumbnail.textPosition === 'top' ? 'items-start pt-12' : generatedThumbnail.textPosition === 'bottom' ? 'items-end pb-12' : 'items-center'} 
                      ${generatedThumbnail.layout === 'center' ? 'justify-center' : generatedThumbnail.layout === 'left' ? 'justify-start pl-12' : 'justify-center'} 
                      relative overflow-hidden
                      ${generatedThumbnail.border === 'solid' ? 'ring-8 ring-white' : ''}
                      ${generatedThumbnail.border === 'glow' ? 'shadow-2xl shadow-orange-500/50' : ''}
                      ${generatedThumbnail.border === 'double' ? 'ring-4 ring-white ring-offset-4 ring-offset-orange-500' : ''}
                      ${generatedThumbnail.border === 'gradient' ? 'p-1' : ''}
                      ${generatedThumbnail.border === 'neon' ? 'shadow-2xl shadow-cyan-500/80' : ''}
                    `}>
                      {/* Custom Background Image */}
                      {generatedThumbnail.image && (
                        <div 
                          className="absolute inset-0 bg-cover bg-center opacity-40"
                          style={{ backgroundImage: `url(${generatedThumbnail.image})` }}
                        />
                      )}
                      
                      {/* Background Templates */}
                      {generatedThumbnail.template === 'modern' && (
                        <div className="absolute inset-0">
                          <div className={`absolute inset-0 bg-gradient-to-br ${generatedThumbnail.colors.overlay} opacity-50`}></div>
                          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 transform translate-x-32 -translate-y-32"></div>
                          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 transform -translate-x-32 translate-y-32"></div>
                        </div>
                      )}

                      {generatedThumbnail.template === 'geometric' && (
                        <div className="absolute inset-0 opacity-15">
                          {[...Array(12)].map((_, i) => (
                            <div
                              key={i}
                              className="absolute border-4 border-white"
                              style={{
                                width: `${50 + Math.random() * 100}px`,
                                height: `${50 + Math.random() * 100}px`,
                                top: `${Math.random() * 80}%`,
                                left: `${Math.random() * 80}%`,
                                transform: `rotate(${Math.random() * 360}deg)`,
                                borderRadius: i % 3 === 0 ? '50%' : '0'
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {generatedThumbnail.template === 'waves' && (
                        <div className="absolute inset-0 overflow-hidden">
                          <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
                            <path d="M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z" fill="white" opacity="0.1"/>
                            <path d="M0,250 Q300,150 600,250 T1200,250 L1200,400 L0,400 Z" fill="white" opacity="0.08"/>
                            <path d="M0,300 Q300,200 600,300 T1200,300 L1200,400 L0,400 Z" fill="white" opacity="0.06"/>
                          </svg>
                        </div>
                      )}

                      {generatedThumbnail.template === 'dots' && (
                        <div className="absolute inset-0">
                          <div className="absolute inset-0" style={{
                            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                            backgroundSize: '40px 40px',
                            opacity: 0.15
                          }}></div>
                        </div>
                      )}

                      {generatedThumbnail.template === 'stripes' && (
                        <div className="absolute inset-0">
                          <div className="absolute inset-0 opacity-15" style={{
                            backgroundImage: 'repeating-linear-gradient(45deg, white 0px, white 20px, transparent 20px, transparent 40px)'
                          }}></div>
                        </div>
                      )}

                      {generatedThumbnail.template === 'hexagon' && (
                        <div className="absolute inset-0 opacity-12">
                          {[...Array(15)].map((_, i) => (
                            <div
                              key={i}
                              className="absolute border-3 border-white"
                              style={{
                                width: '60px',
                                height: '70px',
                                top: `${(i % 3) * 33}%`,
                                left: `${Math.floor(i / 3) * 20}%`,
                                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {generatedThumbnail.template === 'circles' && (
                        <div className="absolute inset-0">
                          {[...Array(20)].map((_, i) => (
                            <div
                              key={i}
                              className="absolute rounded-full bg-white opacity-10"
                              style={{
                                width: `${50 + Math.random() * 150}px`,
                                height: `${50 + Math.random() * 150}px`,
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                transform: 'translate(-50%, -50%)'
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {generatedThumbnail.template === 'abstract' && (
                        <div className="absolute inset-0 opacity-20">
                          <svg className="w-full h-full">
                            <defs>
                              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{stopColor: 'white', stopOpacity: 0.3}} />
                                <stop offset="100%" style={{stopColor: 'white', stopOpacity: 0}} />
                              </linearGradient>
                            </defs>
                            <path d="M0,100 Q200,50 400,100 T800,100 L800,0 L0,0 Z" fill="url(#grad1)"/>
                            <circle cx="150" cy="150" r="100" fill="white" opacity="0.1"/>
                            <circle cx="900" cy="250" r="150" fill="white" opacity="0.1"/>
                            <rect x="600" y="50" width="200" height="200" rx="20" fill="white" opacity="0.08" transform="rotate(15 700 150)"/>
                          </svg>
                        </div>
                      )}

                      {/* Additional Effects */}
                      {generatedThumbnail.effect === 'gradient' && (
                        <div className={`absolute inset-0 bg-gradient-to-br ${generatedThumbnail.colors.overlay} opacity-50`}></div>
                      )}
                      
                      {generatedThumbnail.effect === 'particles' && (
                        <div className="absolute inset-0">
                          {[...Array(25)].map((_, i) => (
                            <div
                              key={i}
                              className="absolute w-2 h-2 bg-white rounded-full opacity-40"
                              style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 2}s`
                              }}
                            ></div>
                          ))}
                        </div>
                      )}

                      {generatedThumbnail.effect === 'rays' && (
                        <div className="absolute inset-0">
                          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/25 via-transparent to-transparent transform -skew-x-12"></div>
                          <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-white/25 via-transparent to-transparent transform skew-x-12"></div>
                          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-white rounded-full blur-3xl opacity-20 transform -translate-x-1/2 -translate-y-1/2"></div>
                        </div>
                      )}

                      {generatedThumbnail.effect === 'geometric' && (
                        <div className="absolute inset-0 opacity-12">
                          <div className="absolute top-5 left-5 w-32 h-32 border-4 border-white rounded-lg transform rotate-12"></div>
                          <div className="absolute bottom-5 right-5 w-40 h-40 border-4 border-white rounded-full"></div>
                          <div className="absolute top-1/2 left-1/2 w-24 h-24 border-4 border-white transform -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
                          <div className="absolute top-10 right-20 w-20 h-20 border-4 border-white rounded-full"></div>
                        </div>
                      )}

                      {/* Icon Display */}
                      {generatedThumbnail.icon && (
                        <div className="absolute top-6 left-6 text-6xl drop-shadow-2xl opacity-90 z-20">
                          {generatedThumbnail.icon}
                        </div>
                      )}

                      {/* Content */}
                      <div className={`relative z-10 ${generatedThumbnail.layout === 'split' ? 'w-full flex items-center' : 'text-center'}`}>
                        {generatedThumbnail.layout === 'split' && (
                          <div className="w-1/3 flex items-center justify-center">
                            {generatedThumbnail.emoji && (
                              <span className="text-8xl drop-shadow-2xl">{generatedThumbnail.emoji}</span>
                            )}
                          </div>
                        )}
                        
                        <div className={generatedThumbnail.layout === 'split' ? 'w-2/3 text-left' : ''}>
                          {generatedThumbnail.emoji && generatedThumbnail.layout !== 'split' && (
                            <div className="text-6xl mb-4 drop-shadow-2xl animate-bounce-slow">{generatedThumbnail.emoji}</div>
                          )}
                          
                          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-black ${generatedThumbnail.colors.text} ${generatedThumbnail.font} uppercase leading-tight
                            ${generatedThumbnail.style === 'outline' ? 'stroke-text' : ''} 
                            ${generatedThumbnail.style === 'shadow' ? 'drop-shadow-2xl' : ''}
                            ${generatedThumbnail.style === '3d' ? 'text-shadow-3d' : ''}
                          `}>
                            {generatedThumbnail.text}
                          </h2>
                          
                          {generatedThumbnail.subtext && (
                            <p className={`mt-3 text-xl md:text-2xl font-bold ${generatedThumbnail.colors.text} opacity-90`}>
                              {generatedThumbnail.subtext}
                            </p>
                          )}
                          
                          {generatedThumbnail.style === 'bold' && (
                            <div className={`mt-4 ${generatedThumbnail.colors.accent} h-2 w-32 ${generatedThumbnail.layout === 'center' ? 'mx-auto' : ''} rounded-full`}></div>
                          )}
                        </div>
                      </div>

                      {/* Corner Decorations */}
                      <div className={`absolute top-3 right-3 ${generatedThumbnail.colors.accent} w-16 h-16 rounded-full opacity-70 blur-2xl`}></div>
                      <div className={`absolute bottom-3 left-3 ${generatedThumbnail.colors.accent} w-20 h-20 rounded-full opacity-60 blur-3xl`}></div>
                    </div>
                  </div>

                  {/* Design Tips */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                      <p className="text-xs font-bold text-blue-700 mb-1">✨ Text Readability</p>
                      <p className="text-xs text-gray-600">High contrast & large fonts</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-xl border-2 border-green-200">
                      <p className="text-xs font-bold text-green-700 mb-1">🎯 Click Rate</p>
                      <p className="text-xs text-gray-600">Bold colors attract viewers</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                      <p className="text-xs font-bold text-purple-700 mb-1">📱 Mobile View</p>
                      <p className="text-xs text-gray-600">Looks great on all devices</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-xl border-2 border-orange-200">
                      <p className="text-xs font-bold text-orange-700 mb-1">🔥 Emoji Power</p>
                      <p className="text-xs text-gray-600">Adds emotion & attention</p>
                    </div>
                  </div>

                  {/* Pro Tips */}
                  <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border-2 border-amber-200 mb-6">
                    <h4 className="font-bold text-amber-700 mb-3 flex items-center gap-2">
                      <span className="text-xl">💡</span> Pro Design Tips
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                        <span>Use ALL CAPS for maximum impact and readability</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                        <span>Keep main text under 40 characters for clarity</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                        <span>High contrast colors (dark bg + bright text) work best</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                        <span>Add emojis to make thumbnails stand out in feeds</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                        <span>Test different layouts to see what gets more clicks</span>
                      </li>
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => alert('Right-click on the thumbnail and select "Save Image As" to download!')}
                      className="py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <FaCheck />
                      Save Image
                    </button>
                    <button
                      onClick={() => {
                        setThumbnailText('');
                        setThumbnailSubtext('');
                        setThumbnailEmoji('');
                        setGeneratedThumbnail(null);
                      }}
                      className="py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <FaPlus />
                      New Design
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center mb-6">
                    <FaFileImage className="text-4xl text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Design Your Thumbnail</h3>
                  <p className="text-gray-600 max-w-sm mb-6">
                    Professional thumbnail creator with 8 background templates, custom images, borders, icons & more!
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-left w-full max-w-sm">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>9 Color Themes</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>8 BG Templates</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>6 Border Styles</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>12 Icons</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>Custom Images</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>4 Text Effects</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>3 Text Positions</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">✓</span>
                      <span>16 Emojis</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* AI Video Analysis Section */}
        <div className="max-w-7xl mx-auto mb-12 relative">
          {/* Video Analysis Background */}
          <div className="absolute inset-0 -z-10 opacity-20">
            <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-400 to-violet-400 rounded-full blur-3xl"></div>
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%238b5cf6' fill-opacity='0.08' fill-rule='evenodd'/%3E%3C/svg%3E")`
              }}
            ></div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
              AI Video
              <span className="text-gradient"> Moment Detector</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload your video clip and let AI analyze facial expressions, body language, and environment to find the perfect moments
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Side - Upload & Settings */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaRocket className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Upload Video</h3>
                  <p className="text-sm text-gray-600">Max 1 minute, up to 100MB</p>
                </div>
              </div>

              {/* Video Upload */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">Select Video File</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                    id="video-upload"
                  />
                  <label
                    htmlFor="video-upload"
                    className="flex items-center justify-center gap-3 py-6 px-6 border-2 border-dashed border-purple-300 rounded-xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all"
                  >
                    {uploadedVideo ? (
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center">
                          <FaFileAlt className="text-3xl text-purple-600" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-gray-900">{uploadedVideo.name}</p>
                          <p className="text-xs text-gray-500">{(uploadedVideo.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <FaFileAlt className="text-4xl text-purple-500" />
                        <div className="text-left">
                          <p className="text-sm font-bold text-gray-900">Upload Video Clip</p>
                          <p className="text-xs text-gray-500">MP4, MOV, AVI • Max 100MB</p>
                        </div>
                      </>
                    )}
                  </label>
                  {uploadedVideo && (
                    <button
                      onClick={() => {
                        setUploadedVideo(null);
                        setVideoPreview(null);
                        setVideoAnalysisResult(null);
                        setDetectedMoments([]);
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600"
                    >
                      <FaTimes className="text-xs" />
                    </button>
                  )}
                </div>
              </div>

              {/* Video Preview */}
              {videoPreview && (
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-700 mb-3">Video Preview</label>
                  <video 
                    src={videoPreview} 
                    controls 
                    className="w-full rounded-xl shadow-lg"
                    style={{ maxHeight: '300px' }}
                  />
                </div>
              )}

              {/* AI Detection Info */}
              <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border-2 border-purple-200">
                <h4 className="font-bold text-purple-700 mb-3 flex items-center gap-2">
                  <span className="text-xl">🤖</span> AI Detection Models
                </h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    <span><strong>Facial Recognition AI:</strong> Detects emotions & expressions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    <span><strong>Body Language AI:</strong> Analyzes posture & gestures</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    <span><strong>Environment AI:</strong> Understands scene & lighting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-purple-500">✓</span>
                    <span><strong>Motion Detection:</strong> Tracks movements & actions</span>
                  </div>
                </div>
              </div>

              {/* Analyze Button */}
              <button
                onClick={handleAnalyzeVideo}
                disabled={!uploadedVideo || isAnalyzingVideo}
                className="w-full py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzingVideo ? (
                  <>
                    <FaSpinner className="text-xl animate-spin" />
                    <span>Analyzing... {videoAnalysisProgress}%</span>
                  </>
                ) : (
                  <>
                    <FaMagic className="text-xl" />
                    <span>Analyze Video with AI</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Side - Analysis Results */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-purple-100">
              {videoAnalysisResult ? (
                <div className="animate-fade-in">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <FaCheckCircle className="text-white text-xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Analysis Complete</h3>
                      <p className="text-sm text-gray-600">Found {detectedMoments.length} key moments</p>
                    </div>
                  </div>

                  {/* Overall Summary */}
                  <div className="mb-6 p-5 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border-2 border-purple-200">
                    <h4 className="font-bold text-purple-900 mb-3 text-lg">📊 Video Summary</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-600">Duration</p>
                        <p className="font-bold text-gray-900">{videoAnalysisResult.duration}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Frames Analyzed</p>
                        <p className="font-bold text-gray-900">{videoAnalysisResult.framesAnalyzed}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Dominant Emotion</p>
                        <p className="font-bold text-green-600">{videoAnalysisResult.dominantEmotion}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Overall Mood</p>
                        <p className="font-bold text-purple-600">{videoAnalysisResult.overallMood}</p>
                      </div>
                    </div>
                  </div>

                  {/* Emotion Distribution */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-3">Emotion Distribution</h4>
                    <div className="space-y-2">
                      {Object.entries(videoAnalysisResult.emotionDistribution).map(([emotion, percentage]) => (
                        <div key={emotion}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="capitalize font-medium">{emotion}</span>
                            <span className="font-bold">{percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                emotion === 'happy' ? 'bg-green-500' :
                                emotion === 'sad' ? 'bg-gray-500' :
                                emotion === 'excited' ? 'bg-orange-500' :
                                emotion === 'focused' ? 'bg-blue-500' :
                                emotion === 'surprised' ? 'bg-yellow-500' :
                                'bg-purple-500'
                              }`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Detected Moments */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-3">🎬 Key Moments Detected</h4>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {detectedMoments.map((moment) => (
                        <div 
                          key={moment.id}
                          onClick={() => setSelectedMoment(selectedMoment?.id === moment.id ? null : moment)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-lg ${
                            selectedMoment?.id === moment.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <span className="text-3xl">{moment.icon}</span>
                              <div>
                                <p className="font-bold text-gray-900">{moment.emotion}</p>
                                <p className="text-xs text-gray-500">at {moment.timestamp}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-purple-600">{moment.confidence}%</p>
                              <p className="text-xs text-gray-500">confidence</p>
                            </div>
                          </div>
                          
                          {selectedMoment?.id === moment.id && (
                            <div className="mt-3 pt-3 border-t border-gray-200 space-y-2 text-sm">
                              <div>
                                <p className="font-semibold text-gray-700">😊 Expression:</p>
                                <p className="text-gray-600">{moment.description}</p>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-700">🤸 Body Language:</p>
                                <p className="text-gray-600">{moment.bodyLanguage}</p>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-700">🌍 Environment:</p>
                                <p className="text-gray-600">{moment.environment}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Recommendations */}
                  <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border-2 border-amber-200 mb-6">
                    <h4 className="font-bold text-amber-700 mb-3 flex items-center gap-2">
                      <span className="text-xl">💡</span> AI Recommendations
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      {videoAnalysisResult.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => alert('Export feature coming soon! You can screenshot the results for now.')}
                      className="py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <FaCheck />
                      Export Results
                    </button>
                    <button
                      onClick={() => {
                        setVideoAnalysisResult(null);
                        setDetectedMoments([]);
                        setSelectedMoment(null);
                      }}
                      className="py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <FaPlus />
                      New Analysis
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center mb-6">
                    <FaRocket className="text-4xl text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">AI-Powered Analysis</h3>
                  <p className="text-gray-600 max-w-sm mb-6">
                    Upload your video and let our advanced AI detect emotions, body language, and perfect moments for your content.
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-left w-full max-w-sm">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-purple-500">✓</span>
                      <span>Emotion Detection</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-purple-500">✓</span>
                      <span>Body Language</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-purple-500">✓</span>
                      <span>Scene Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-purple-500">✓</span>
                      <span>Moment Detection</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-purple-500">✓</span>
                      <span>AI Insights</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-purple-500">✓</span>
                      <span>Recommendations</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
