import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Gift, Award, Star, Sparkles, CheckCircle } from "lucide-react";
import safetyKitImage from "@assets/generated_images/Safety_kit_with_verification_badge_37db4d7b.png";

interface RewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  rewardType: 'safety-kit' | 'badge' | 'level-up';
  points: number;
}

export default function RewardsModal({ isOpen, onClose, rewardType, points }: RewardsModalProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      setAnimate(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
    setAnimate(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const getRewardContent = () => {
    switch (rewardType) {
      case 'safety-kit':
        return {
          title: '🎉 Congratulations! 🎉',
          subtitle: 'You\'ve unlocked the Safety Kit!',
          description: 'You\'ve reached 1000 points and earned this special reward verified by the government!',
          icon: <Gift className="h-16 w-16 text-yellow-500" />,
          bgColor: 'from-yellow-400 to-orange-500',
          image: safetyKitImage
        };
      case 'badge':
        return {
          title: '🏆 New Badge Earned! 🏆',
          subtitle: 'Earthquake Safety Expert',
          description: 'You\'ve mastered earthquake safety procedures and earned this achievement badge!',
          icon: <Award className="h-16 w-16 text-purple-500" />,
          bgColor: 'from-purple-400 to-pink-500'
        };
      case 'level-up':
        return {
          title: '⭐ Level Up! ⭐',
          subtitle: 'Safety Hero Level 4',
          description: 'Your safety knowledge has grown! Keep learning to reach even higher levels.',
          icon: <Star className="h-16 w-16 text-blue-500" />,
          bgColor: 'from-blue-400 to-cyan-500'
        };
      default:
        return {
          title: 'Reward Unlocked!',
          subtitle: 'Great Job!',
          description: 'Keep up the excellent work!',
          icon: <Sparkles className="h-16 w-16 text-green-500" />,
          bgColor: 'from-green-400 to-emerald-500'
        };
    }
  };

  const reward = getRewardContent();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={onClose}>
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute animate-bounce-gentle`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                fontSize: '24px',
              }}
            >
              {['🎉', '⭐', '🏆', '🎊', '✨'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <Card 
        className={`max-w-md w-full mx-auto shadow-2xl border-0 overflow-hidden ${
          animate ? 'animate-bounce-gentle' : ''
        }`} 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with gradient */}
        <div className={`bg-gradient-to-r ${reward.bgColor} p-6 text-white text-center relative`}>
          <div className="absolute inset-0 bg-white/10"></div>
          <div className="relative z-10">
            <div className="mb-4 animate-bounce">
              {reward.icon}
            </div>
            <h2 className="text-2xl font-display font-bold mb-2">
              {reward.title}
            </h2>
            <p className="text-lg opacity-90">
              {reward.subtitle}
            </p>
          </div>
        </div>

        <CardContent className="p-6 space-y-6">
          {/* Reward Image */}
          {reward.image && (
            <div className="text-center">
              <img 
                src={reward.image} 
                alt="Safety Kit Reward" 
                className="w-full max-w-sm mx-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          {/* Description */}
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {reward.description}
            </p>
            
            <div className="flex items-center justify-center gap-2 mb-4">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="font-medium text-green-600 dark:text-green-400">
                {points.toLocaleString()} Points Earned!
              </span>
            </div>
          </div>

          {/* Government Verification (for safety kit) */}
          {rewardType === 'safety-kit' && (
            <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                <Badge variant="secondary" className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                  GOVT VERIFIED
                </Badge>
              </div>
              <p className="text-sm text-green-700 dark:text-green-300 text-center">
                This safety kit meets all government safety standards and contains essential emergency supplies.
              </p>
            </div>
          )}

          {/* Fun Stats */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-display font-bold text-gray-900 dark:text-gray-100">
                  {points >= 1000 ? '100' : Math.floor((points / 1000) * 100)}%
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Safety Score</div>
              </div>
              <div>
                <div className="text-lg font-display font-bold text-gray-900 dark:text-gray-100">
                  {Math.floor(points / 100)}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Skills Learned</div>
              </div>
              <div>
                <div className="text-lg font-display font-bold text-gray-900 dark:text-gray-100">
                  #{Math.floor(Math.random() * 50) + 1}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Class Rank</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button 
              onClick={onClose}
              className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-display text-lg py-3"
              data-testid="button-continue-learning"
            >
              Continue Learning! 🚀
            </Button>
            
            <div className="text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Keep earning points to unlock more rewards!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}