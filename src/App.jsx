import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Market from './components/Market';
import Team from './components/Team';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import OnboardingQuestions from './components/OnboardingQuestions';
import Dashboard from './components/Dashboard';
import AIChat from './components/AIChat';
import './styles.css';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check if user is already logged in
    const userData = localStorage.getItem('userData');
    if (userData) {
      const data = JSON.parse(userData);
      if (data.onboardingAnswers) {
        setIsLoggedIn(true);
      }
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRegisterClick = () => {
    setShowAuthModal(true);
  };

  const handleAuthComplete = () => {
    setShowAuthModal(false);
    setShowOnboarding(true);
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    setShowDashboard(true);
    setIsLoggedIn(true);
  };

  const handleDashboardClick = () => {
    setShowDashboard(true);
  };

  const handleBackToHome = () => {
    setShowDashboard(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('userData');
    setIsLoggedIn(false);
    setShowDashboard(false);
    setShowAuthModal(false);
    setShowOnboarding(false);
  };

  const handleAIChatToggle = () => {
    setShowAIChat(!showAIChat);
  };

  if (showDashboard) {
    return (
      <>
        <Dashboard onLogout={handleLogout} onBackToHome={handleBackToHome} />
        <AIChat isOpen={showAIChat} onClose={() => setShowAIChat(false)} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full overflow-x-hidden">
      <Navbar 
        scrolled={scrolled} 
        onRegisterClick={handleRegisterClick}
        isLoggedIn={isLoggedIn}
        onDashboardClick={handleDashboardClick}
        onAIChatClick={handleAIChatToggle}
      />
      
      <Hero />
      <Features />
      <Problem />
      <Solution />
      <Market />
      <Team />
      <CTA />
      <Footer />

      {/* Modals */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onAuthComplete={handleAuthComplete}
      />
      
      {showOnboarding && (
        <OnboardingQuestions onComplete={handleOnboardingComplete} />
      )}

      {/* AI Chat Widget */}
      <AIChat isOpen={showAIChat} onClose={() => setShowAIChat(false)} />
    </div>
  );
}

export default App;
