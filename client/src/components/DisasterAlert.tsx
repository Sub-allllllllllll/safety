import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  X, 
  MapPin, 
  Clock, 
  Volume2,
  VolumeX 
} from "lucide-react";

interface DisasterAlertProps {
  isVisible?: boolean;
  onClose?: () => void;
}

interface Alert {
  id: string;
  type: 'earthquake' | 'flood' | 'fire' | 'cyclone';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  location: string;
  time: string;
  description: string;
  source: string;
}

export default function DisasterAlert({ isVisible = true, onClose }: DisasterAlertProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [currentAlertIndex, setCurrentAlertIndex] = useState(0);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  // todo: remove mock data functionality
  const mockAlerts: Alert[] = [
    {
      id: '1',
      type: 'earthquake',
      severity: 'high',
      title: 'Earthquake Alert - Magnitude 5.8',
      location: 'Delhi NCR Region',
      time: '2 minutes ago',
      description: 'Strong earthquake detected. Take immediate safety precautions. Drop, Cover, Hold On.',
      source: 'National Disaster Management Authority (NDMA)'
    },
    {
      id: '2', 
      type: 'flood',
      severity: 'medium',
      title: 'Heavy Rainfall Warning',
      location: 'Mumbai Metropolitan Region',
      time: '15 minutes ago',
      description: 'Heavy rainfall expected. Avoid waterlogged areas and low-lying regions.',
      source: 'India Meteorological Department (IMD)'
    },
    {
      id: '3',
      type: 'cyclone',
      severity: 'critical',
      title: 'Cyclone Biparjoy Approaching',
      location: 'Gujarat Coastal Areas',
      time: '1 hour ago',
      description: 'Severe cyclonic storm approaching. Evacuate coastal areas immediately.',
      source: 'Indian National Centre for Ocean Information Services (INCOIS)'
    }
  ];

  useEffect(() => {
    setAlerts(mockAlerts);
  }, []);

  useEffect(() => {
    if (alerts.length > 1 && !isPaused) {
      const interval = setInterval(() => {
        setCurrentAlertIndex((prev) => (prev + 1) % alerts.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [alerts.length, isPaused]);

  if (!isVisible || alerts.length === 0) return null;

  const currentAlert = alerts[currentAlertIndex];

  const getSeverityColors = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          bg: 'bg-red-50 dark:bg-red-950',
          border: 'border-red-200 dark:border-red-800',
          text: 'text-red-800 dark:text-red-200',
          badge: 'bg-red-500'
        };
      case 'high':
        return {
          bg: 'bg-orange-50 dark:bg-orange-950',
          border: 'border-orange-200 dark:border-orange-800',
          text: 'text-orange-800 dark:text-orange-200',
          badge: 'bg-orange-500'
        };
      case 'medium':
        return {
          bg: 'bg-yellow-50 dark:bg-yellow-950',
          border: 'border-yellow-200 dark:border-yellow-800',
          text: 'text-yellow-800 dark:text-yellow-200',
          badge: 'bg-yellow-500'
        };
      default:
        return {
          bg: 'bg-blue-50 dark:bg-blue-950',
          border: 'border-blue-200 dark:border-blue-800',
          text: 'text-blue-800 dark:text-blue-200',
          badge: 'bg-blue-500'
        };
    }
  };

  const getTypeIcon = (type: string) => {
    const iconClass = "h-6 w-6";
    switch (type) {
      case 'earthquake':
        return <AlertTriangle className={iconClass} />;
      case 'flood':
        return <div className={`${iconClass} text-blue-500`}>🌊</div>;
      case 'fire':
        return <div className={`${iconClass} text-red-500`}>🔥</div>;
      case 'cyclone':
        return <div className={`${iconClass} text-purple-500`}>🌀</div>;
      default:
        return <AlertTriangle className={iconClass} />;
    }
  };

  const colors = getSeverityColors(currentAlert.severity);

  return (
    <div className="fixed top-0 left-0 right-0 z-40 p-4">
      <Card className={`${colors.bg} ${colors.border} border-2 shadow-lg max-w-4xl mx-auto animate-pulse-glow`}>
        <div className="p-4">
          <div className="flex items-start gap-4">
            {/* Alert Icon */}
            <div className={`flex-shrink-0 p-2 rounded-full ${colors.badge} animate-bounce`}>
              {getTypeIcon(currentAlert.type)}
            </div>

            {/* Alert Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className={`${colors.badge} text-white font-display`}>
                  {currentAlert.severity.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {currentAlert.type.charAt(0).toUpperCase() + currentAlert.type.slice(1)}
                </Badge>
                {alerts.length > 1 && (
                  <Badge variant="secondary" className="text-xs">
                    {currentAlertIndex + 1} of {alerts.length}
                  </Badge>
                )}
              </div>

              <h3 className={`font-display font-bold text-lg ${colors.text} mb-2`}>
                🚨 {currentAlert.title}
              </h3>

              <div className="grid md:grid-cols-2 gap-4 mb-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className={colors.text}>{currentAlert.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className={colors.text}>{currentAlert.time}</span>
                </div>
              </div>

              <p className={`text-sm ${colors.text} mb-3 font-medium`}>
                {currentAlert.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Source: {currentAlert.source}
                </div>
                
                {/* Progress indicator */}
                {alerts.length > 1 && (
                  <div className="flex items-center gap-1">
                    {alerts.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full ${
                          index === currentAlertIndex 
                            ? colors.badge 
                            : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex-shrink-0 flex items-center gap-2">
              {alerts.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsPaused(!isPaused)}
                  className="hover-elevate"
                  data-testid="button-pause-alerts"
                >
                  {isPaused ? '▶️' : '⏸️'}
                </Button>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAudioEnabled(!isAudioEnabled)}
                className="hover-elevate"
                data-testid="button-toggle-audio"
              >
                {isAudioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>
              
              {onClose && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="hover-elevate"
                  data-testid="button-close-alert"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
            <Button size="sm" variant="outline" className="text-xs hover-elevate" data-testid="button-safety-tips">
              🛡️ Safety Tips
            </Button>
            <Button size="sm" variant="outline" className="text-xs hover-elevate" data-testid="button-emergency-contacts">
              📞 Emergency Contacts
            </Button>
            <Button size="sm" variant="outline" className="text-xs hover-elevate" data-testid="button-share-alert">
              🔗 Share Alert
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}