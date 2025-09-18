import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Users, Trophy, AlertTriangle } from "lucide-react";
import heroImage from "@assets/generated_images/Kids_earthquake_drill_illustration_c0f5a2c7.png";

interface HeroSectionProps {
  onLogin: () => void;
  onTeacherLogin: () => void;
}

export default function HeroSection({ onLogin, onTeacherLogin }: HeroSectionProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950 dark:via-purple-950 dark:to-pink-950 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-300 rounded-full animate-bounce-gentle opacity-60"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-green-300 rounded-full animate-float opacity-50"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-red-300 rounded-full animate-pulse opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-5 h-5 bg-purple-300 rounded-full animate-bounce-gentle opacity-50"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 lg:py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            SafetyHeroes
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Learn disaster preparedness through fun games and interactive challenges!
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of kids learning how to stay safe during earthquakes, fires, and other emergencies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={heroImage} 
              alt="Kids learning earthquake safety drills" 
              className="w-full rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center hover-elevate">
                <Shield className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Safety Training
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Interactive modules for earthquake, fire, and flood safety
                </p>
              </Card>
              
              <Card className="p-6 text-center hover-elevate">
                <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Earn Rewards
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Collect badges and unlock safety kits
                </p>
              </Card>
              
              <Card className="p-6 text-center hover-elevate">
                <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Real Alerts
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Get live disaster warnings from official sources
                </p>
              </Card>
              
              <Card className="p-6 text-center hover-elevate">
                <Users className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Learn Together
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Compete with classmates and track progress
                </p>
              </Card>
            </div>

            <div className="space-y-4">
              <Button 
                onClick={onLogin}
                size="lg" 
                className="w-full text-xl py-6 font-display bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg"
                data-testid="button-student-login"
              >
                Start Learning (Students)
              </Button>
              
              <Button 
                onClick={onTeacherLogin}
                variant="outline" 
                size="lg" 
                className="w-full text-lg py-4 font-display"
                data-testid="button-teacher-login"
              >
                Teacher Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}