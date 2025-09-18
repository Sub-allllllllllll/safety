import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Zap, 
  Target, 
  Star, 
  Play, 
  AlertCircle,
  BookOpen,
  Award
} from "lucide-react";
import badgesImage from "@assets/generated_images/Achievement_badges_collection_f6e3f25e.png";

interface StudentDashboardProps {
  studentName: string;
  points: number;
  level: number;
  progress: number;
  badges: number;
  onStartTraining: () => void;
}

export default function StudentDashboard({ 
  studentName, 
  points, 
  level, 
  progress, 
  badges,
  onStartTraining 
}: StudentDashboardProps) {
  const [animatePoints, setAnimatePoints] = useState(false);

  // todo: remove mock data functionality
  const mockAchievements = [
    { name: "Earthquake Expert", unlocked: true, icon: "🏆" },
    { name: "Fire Safety Hero", unlocked: true, icon: "🔥" },
    { name: "Flood Champion", unlocked: false, icon: "🌊" },
    { name: "First Aid Master", unlocked: false, icon: "⚕️" },
  ];

  const mockModules = [
    { name: "Earthquake Safety", completed: true, points: 250 },
    { name: "Fire Emergency", completed: false, points: 200 },
    { name: "Flood Response", completed: false, points: 300 },
  ];

  const handlePointsClick = () => {
    setAnimatePoints(true);
    setTimeout(() => setAnimatePoints(false), 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50 dark:from-blue-950 dark:via-green-950 dark:to-yellow-950 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 dark:text-gray-100 mb-2">
            Welcome back, {studentName}! 👋
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Ready to become a Safety Hero today?
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center hover-elevate cursor-pointer" onClick={handlePointsClick}>
            <CardContent className="p-6">
              <div className={`inline-flex items-center justify-center w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full mb-4 ${animatePoints ? 'animate-pulse-glow' : ''}`}>
                <Zap className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className={`text-2xl font-display font-bold text-gray-900 dark:text-gray-100 ${animatePoints ? 'animate-bounce' : ''}`} data-testid="text-points">
                {points.toLocaleString()}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Points Earned</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-level">
                Level {level}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Safety Level</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full mb-4">
                <Trophy className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-badges">
                {badges}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Badges Earned</p>
            </CardContent>
          </Card>

          <Card className="text-center hover-elevate">
            <CardContent className="p-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full mb-4">
                <Star className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100" data-testid="text-progress">
                {progress}%
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Complete</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Training Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Overview */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display">
                  <BookOpen className="h-5 w-5 text-blue-500" />
                  Your Learning Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{progress}%</span>
                </div>
                <Progress value={progress} className="h-3" />
                
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Keep going! You need {1000 - points} more points to unlock the Safety Kit reward! 🎁
                </div>
              </CardContent>
            </Card>

            {/* Training Modules */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display">
                  <Play className="h-5 w-5 text-green-500" />
                  Training Modules
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockModules.map((module, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover-elevate">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${module.completed ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">{module.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">+{module.points} points</p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant={module.completed ? "secondary" : "default"}
                        onClick={onStartTraining}
                        data-testid={`button-module-${index}`}
                      >
                        {module.completed ? "Review" : "Start"}
                      </Button>
                    </div>
                  ))}
                </div>

                <Button 
                  size="lg" 
                  className="w-full mt-6 font-display text-lg py-6 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700"
                  onClick={onStartTraining}
                  data-testid="button-start-training"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Start Earthquake Drill Training
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievement Badges */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display">
                  <Award className="h-5 w-5 text-yellow-500" />
                  Your Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <img 
                    src={badgesImage} 
                    alt="Achievement badges collection" 
                    className="w-full rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {mockAchievements.map((achievement, index) => (
                    <div 
                      key={index}
                      className={`p-2 rounded-lg text-center text-xs ${
                        achievement.unlocked 
                          ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600'
                      }`}
                    >
                      <div className="text-lg mb-1">{achievement.icon}</div>
                      <div className="font-medium">{achievement.name}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-sm">
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                  Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200">💡 Did you know?</p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    Drop, Cover, and Hold On is the best action during an earthquake!
                  </p>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                  <p className="text-sm font-medium text-green-800 dark:text-green-200">🎯 Today's Goal</p>
                  <p className="text-xs text-green-700 dark:text-green-300">
                    Complete one safety drill to earn 200 points!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}