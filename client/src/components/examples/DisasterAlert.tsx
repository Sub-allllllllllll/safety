import { useState } from 'react';
import { Button } from "@/components/ui/button";
import DisasterAlert from '../DisasterAlert';

export default function DisasterAlertExample() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 p-4">
      <div className="max-w-2xl mx-auto pt-32 text-center">
        <h2 className="text-2xl font-display font-bold mb-4">Disaster Alert System</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Real-time disaster alerts from official government sources
        </p>
        
        <Button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? 'Hide Alert' : 'Show Alert'}
        </Button>
      </div>
      
      <DisasterAlert 
        isVisible={isVisible}
        onClose={() => setIsVisible(false)}
      />
    </div>
  );
}