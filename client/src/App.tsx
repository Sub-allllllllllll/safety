import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Import components
import HeroSection from "./components/HeroSection";
import StudentDashboard from "./components/StudentDashboard";
import EarthquakeDrill from "./components/EarthquakeDrill";
import RewardsModal from "./components/RewardsModal";
import DisasterAlert from "./components/DisasterAlert";
import ChatbotWidget from "./components/ChatbotWidget";
import TeacherDashboard from "./components/TeacherDashboard";
import ThemeToggle from "./components/ThemeToggle";
import LanguageToggle from "./components/LanguageToggle";
import NotFound from "@/pages/not-found";

function Router() {
  const [currentView, setCurrentView] = useState<'landing' | 'student' | 'teacher' | 'drill'>('landing');
  const [studentData, setStudentData] = useState({
    name: "Alex Kumar",
    points: 750,
    level: 3,
    progress: 65,
    badges: 4
  });
  const [showRewards, setShowRewards] = useState(false);
  const [showAlert, setShowAlert] = useState(true);

  // Simulate user actions
  const handleLogin = () => {
    console.log('Student login initiated');
    setCurrentView('student');
  };

  const handleTeacherLogin = () => {
    console.log('Teacher login initiated');
    setCurrentView('teacher');
  };

  const handleStartTraining = () => {
    console.log('Starting earthquake drill training');
    setCurrentView('drill');
  };

  const handleDrillComplete = (score: number) => {
    console.log(`Drill completed with score: ${score}`);
    // Update student data
    const newPoints = studentData.points + score;
    setStudentData(prev => ({
      ...prev,
      points: newPoints,
      progress: Math.min(100, prev.progress + 15),
      level: newPoints >= 1000 ? prev.level + 1 : prev.level
    }));

    // Show rewards if threshold reached
    if (newPoints >= 1000 && studentData.points < 1000) {
      setShowRewards(true);
    }

    setCurrentView('student');
  };

  const handleBackToDashboard = () => {
    setCurrentView('student');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  return (
    <div className="relative min-h-screen">
      {/* Header with controls - only show on non-landing views */}
      {currentView !== 'landing' && (
        <div className="fixed top-4 right-4 z-40 flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
          <button
            onClick={handleBackToLanding}
            className="text-sm px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-lg hover-elevate"
            data-testid="button-back-to-landing"
          >
            ← Home
          </button>
        </div>
      )}

      {/* Disaster Alert - show on all views except landing */}
      {currentView !== 'landing' && (
        <DisasterAlert isVisible={showAlert} onClose={() => setShowAlert(false)} />
      )}

      {/* Main Content */}
      <Switch>
        <Route path="/">
          {currentView === 'landing' && (
            <div className="relative">
              {/* Header controls for landing */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-3">
                <LanguageToggle />
                <ThemeToggle />
              </div>
              
              <HeroSection 
                onLogin={handleLogin}
                onTeacherLogin={handleTeacherLogin}
              />
            </div>
          )}
          
          {currentView === 'student' && (
            <div className="relative">
              <StudentDashboard
                studentName={studentData.name}
                points={studentData.points}
                level={studentData.level}
                progress={studentData.progress}
                badges={studentData.badges}
                onStartTraining={handleStartTraining}
              />
            </div>
          )}
          
          {currentView === 'teacher' && (
            <TeacherDashboard
              schoolName="Green Valley Public School"
              teacherName="Mrs. Priya Sharma"
            />
          )}
          
          {currentView === 'drill' && (
            <EarthquakeDrill
              onComplete={handleDrillComplete}
              onBack={handleBackToDashboard}
            />
          )}
        </Route>
        
        <Route component={NotFound} />
      </Switch>

      {/* Chatbot - show on all views except landing and drill */}
      {currentView !== 'landing' && currentView !== 'drill' && (
        <ChatbotWidget />
      )}

      {/* Rewards Modal */}
      <RewardsModal
        isOpen={showRewards}
        onClose={() => setShowRewards(false)}
        rewardType="safety-kit"
        points={studentData.points}
      />

      {/* Demo Controls - only in prototype */}
      {currentView === 'student' && (
        <div className="fixed bottom-4 left-4 z-30 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-medium">
            🎮 Prototype Demo Controls
          </p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setShowRewards(true)}
              className="text-xs px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded hover-elevate"
              data-testid="button-demo-rewards"
            >
              Show Rewards
            </button>
            <button
              onClick={() => setShowAlert(true)}
              className="text-xs px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded hover-elevate"
              data-testid="button-demo-alert"
            >
              Show Alert
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}