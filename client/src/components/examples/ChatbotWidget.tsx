import { useState } from 'react';
import { Button } from "@/components/ui/button";
import ChatbotWidget from '../ChatbotWidget';

export default function ChatbotWidgetExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 p-4">
      <div className="max-w-2xl mx-auto text-center py-20">
        <h2 className="text-2xl font-display font-bold mb-4">AI Safety Chatbot</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Interactive chatbot providing disaster safety guidance for kids
        </p>
        
        <Button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Close Chatbot' : 'Open Chatbot'}
        </Button>
      </div>
      
      <ChatbotWidget 
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
      />
    </div>
  );
}