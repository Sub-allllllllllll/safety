import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  AlertTriangle, 
  Timer, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  Zap
} from "lucide-react";

interface EarthquakeDrillProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

type GameState = 'intro' | 'countdown' | 'shake' | 'question' | 'result' | 'completed';

export default function EarthquakeDrill({ onComplete, onBack }: EarthquakeDrillProps) {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [countdown, setCountdown] = useState(3);
  const [shakeTimer, setShakeTimer] = useState(5);
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  // todo: remove mock data functionality
  const questions = [
    {
      question: "An earthquake starts! What should you do first?",
      options: [
        "Run outside immediately",
        "Hide under a strong desk or table", 
        "Stand near a window",
        "Call for help"
      ],
      correctAnswer: 1,
      explanation: "Drop, Cover, and Hold On! Get under a sturdy desk or table to protect yourself from falling objects."
    },
    {
      question: "Where is the safest place during an earthquake?",
      options: [
        "Under a doorway",
        "Next to a tall bookshelf",
        "Under a strong table away from windows",
        "In an elevator"
      ],
      correctAnswer: 2,
      explanation: "Under a strong table, away from windows and objects that could fall, is the safest spot."
    },
    {
      question: "After the shaking stops, what should you do?",
      options: [
        "Stay where you are and wait",
        "Carefully exit the building if safe to do so",
        "Run as fast as you can",
        "Take the elevator"
      ],
      correctAnswer: 1,
      explanation: "Wait for the shaking to completely stop, then carefully and calmly exit if it's safe to do so."
    }
  ];

  useEffect(() => {
    if (gameState === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'countdown' && countdown === 0) {
      setGameState('shake');
      setIsShaking(true);
    }
  }, [gameState, countdown]);

  useEffect(() => {
    if (gameState === 'shake' && shakeTimer > 0) {
      const timer = setTimeout(() => setShakeTimer(shakeTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'shake' && shakeTimer === 0) {
      setIsShaking(false);
      setGameState('question');
    }
  }, [gameState, shakeTimer]);

  const startDrill = () => {
    setGameState('countdown');
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    
    const isCorrect = answerIndex === questions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 100);
    } else {
      setScore(Math.max(0, score - 25));
    }
    
    setGameState('result');
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setGameState('question');
    } else {
      setGameState('completed');
    }
  };

  const handleComplete = () => {
    onComplete(score);
  };

  const renderIntro = () => (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-display text-2xl">
          <AlertTriangle className="h-6 w-6 text-orange-500" />
          Earthquake Drill Training
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
          <h3 className="font-display font-bold text-lg text-orange-800 dark:text-orange-200 mb-4">
            🚨 Emergency Simulation
          </h3>
          <div className="space-y-3 text-sm text-orange-700 dark:text-orange-300">
            <p>• You'll experience a 5-second earthquake simulation (screen shake)</p>
            <p>• Answer safety questions correctly to earn points</p>
            <p>• Wrong answers will deduct points, so think carefully!</p>
            <p>• Remember: Drop, Cover, and Hold On!</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" onClick={onBack} data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <Button 
            onClick={startDrill} 
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-display"
            data-testid="button-start-drill"
          >
            Start Earthquake Drill
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderCountdown = () => (
    <Card className="max-w-md mx-auto text-center">
      <CardContent className="p-12">
        <div className="text-8xl font-display font-bold text-red-500 mb-4 animate-pulse">
          {countdown}
        </div>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Get ready for earthquake simulation...
        </p>
      </CardContent>
    </Card>
  );

  const renderShake = () => (
    <div className={`${isShaking ? 'animate-shake' : ''} transition-all`}>
      <Card className="max-w-lg mx-auto text-center bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
        <CardContent className="p-12">
          <AlertTriangle className="h-24 w-24 text-red-500 mx-auto mb-6 animate-bounce" />
          <h2 className="text-3xl font-display font-bold text-red-700 dark:text-red-300 mb-4">
            🚨 EARTHQUAKE! 🚨
          </h2>
          <div className="flex items-center justify-center gap-2 text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
            <Timer className="h-8 w-8" />
            {shakeTimer}s
          </div>
          <p className="text-lg text-red-600 dark:text-red-400 font-medium">
            Remember: Drop, Cover, Hold On!
          </p>
        </CardContent>
      </Card>
    </div>
  );

  const renderQuestion = () => {
    const question = questions[currentQuestion];
    return (
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-display text-xl">
              Question {currentQuestion + 1} of {questions.length}
            </CardTitle>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Zap className="h-4 w-4" />
              Score: {score}
            </div>
          </div>
          <Progress value={(currentQuestion / questions.length) * 100} />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 className="font-display text-lg font-bold text-blue-800 dark:text-blue-200 mb-4">
              {question.question}
            </h3>
          </div>
          
          <div className="grid gap-3">
            {question.options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                className="p-6 text-left h-auto hover-elevate"
                onClick={() => handleAnswerSelect(index)}
                data-testid={`button-option-${index}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderResult = () => {
    const question = questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    return (
      <Card className="max-w-3xl mx-auto">
        <CardContent className="p-8">
          <div className={`text-center mb-6 p-6 rounded-lg ${
            isCorrect 
              ? 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800' 
              : 'bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800'
          }`}>
            {isCorrect ? (
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            ) : (
              <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            )}
            
            <h3 className={`text-2xl font-display font-bold mb-2 ${
              isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
            }`}>
              {isCorrect ? 'Excellent! 🎉' : 'Not quite right 😔'}
            </h3>
            
            <p className={`text-lg ${
              isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {isCorrect ? '+100 points!' : '-25 points'}
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
            <h4 className="font-display font-bold text-blue-800 dark:text-blue-200 mb-2">
              💡 Safety Explanation
            </h4>
            <p className="text-blue-700 dark:text-blue-300">
              {question.explanation}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-gray-100">
              <Zap className="h-5 w-5 text-yellow-500" />
              Total Score: {score}
            </div>
            <Button 
              onClick={nextQuestion}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-display"
              data-testid="button-next-question"
            >
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Drill'}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderCompleted = () => (
    <Card className="max-w-2xl mx-auto text-center">
      <CardContent className="p-12">
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-gray-100 mb-4">
          Drill Complete!
        </h2>
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mb-6">
          <div className="text-4xl font-display font-bold text-yellow-600 dark:text-yellow-400 mb-2">
            {score} Points Earned!
          </div>
          <p className="text-yellow-700 dark:text-yellow-300">
            {score >= 250 ? 'Outstanding safety knowledge!' : 
             score >= 150 ? 'Good job! Keep practicing!' : 
             'Keep learning to improve your safety skills!'}
          </p>
        </div>
        
        <Button 
          onClick={handleComplete}
          size="lg"
          className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-display text-lg px-8 py-4"
          data-testid="button-complete-drill"
        >
          Return to Dashboard
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 dark:from-orange-950 dark:via-red-950 dark:to-pink-950 p-4 flex items-center justify-center">
      {gameState === 'intro' && renderIntro()}
      {gameState === 'countdown' && renderCountdown()}
      {gameState === 'shake' && renderShake()}
      {gameState === 'question' && renderQuestion()}
      {gameState === 'result' && renderResult()}
      {gameState === 'completed' && renderCompleted()}
    </div>
  );
}