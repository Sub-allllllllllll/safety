import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2, 
  HelpCircle,
  Shield,
  Volume2,
  VolumeX
} from "lucide-react";
import mascotImage from "@assets/generated_images/Safety_superhero_mascot_character_e61b53ae.png";

interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  suggestions?: string[];
}

interface ChatbotWidgetProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function ChatbotWidget({ isOpen: controlledIsOpen, onToggle }: ChatbotWidgetProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  // todo: remove mock data functionality
  const botResponses: { [key: string]: string } = {
    "earthquake": "🏠 During an earthquake: DROP to your hands and knees, take COVER under a desk or table, and HOLD ON until shaking stops! Stay away from windows and heavy objects that might fall.",
    "fire": "🔥 In a fire emergency: Stay low to avoid smoke, feel doors before opening them, and GET OUT fast! Never use elevators during a fire. Meet at your family meeting point outside.",
    "flood": "🌊 During flooding: Move to higher ground immediately! Never walk or drive through flood water - it can be deeper and stronger than it looks. Listen to emergency radio for updates.",
    "emergency": "📞 Emergency Numbers: 112 (All emergencies), 100 (Police), 101 (Fire), 108 (Ambulance). Save these numbers in your phone and teach them to your family!",
    "kit": "🎒 Emergency Kit should have: Water (1 gallon per person), non-perishable food, flashlight, first aid kit, radio, batteries, whistle, and important documents in waterproof bag.",
    "hello": "👋 Hi there, Safety Hero! I'm SafeBot, your disaster preparedness assistant. Ask me about earthquake safety, fire emergencies, floods, or emergency kits!",
    "help": "🤖 I can help you with: Earthquake safety 🏠, Fire emergencies 🔥, Flood safety 🌊, Emergency kits 🎒, Emergency numbers 📞. Just ask me anything!",
    "default": "🤔 That's a great question! For specific safety information, try asking about earthquakes, fires, floods, emergency kits, or emergency numbers. I'm here to keep you safe!"
  };

  const quickSuggestions = [
    "What to do in earthquake?",
    "Fire safety tips",
    "Emergency numbers",
    "Build emergency kit"
  ];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(botResponses.hello, quickSuggestions);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const addBotMessage = (text: string, suggestions?: string[]) => {
    setIsTyping(true);
    
    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: Date.now().toString(),
        text,
        isBot: true,
        timestamp: new Date(),
        suggestions
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
      
      if (!isOpen) {
        setUnreadCount(prev => prev + 1);
      }
    }, 1000 + Math.random() * 1000); // Simulate typing delay
  };

  const getBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerInput.includes(key)) {
        return response;
      }
    }
    
    return botResponses.default;
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Get and add bot response
    const response = getBotResponse(inputValue);
    addBotMessage(response, Math.random() > 0.5 ? quickSuggestions : undefined);
    
    setInputValue("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    setTimeout(handleSendMessage, 100);
  };

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
    
    if (!internalIsOpen) {
      setUnreadCount(0);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  // Floating button when closed
  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          <Button
            onClick={handleToggle}
            className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg animate-float"
            data-testid="button-open-chatbot"
          >
            <MessageCircle className="h-8 w-8" />
          </Button>
          
          {unreadCount > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white min-w-[24px] h-6 flex items-center justify-center text-xs animate-bounce">
              {unreadCount}
            </Badge>
          )}
          
          <div className="absolute bottom-20 right-0 bg-black/75 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap animate-bounce-gentle">
            Ask me about safety! 💬
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 max-h-[600px] z-50">
      <Card className="shadow-2xl border-2 border-blue-200 dark:border-blue-800 overflow-hidden">
        {/* Header */}
        <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full p-1">
                <img 
                  src={mascotImage} 
                  alt="SafeBot Mascot" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <CardTitle className="text-lg font-display">SafeBot 🦸‍♂️</CardTitle>
                <div className="flex items-center gap-1 text-xs opacity-90">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  Online & Ready to Help!
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMuted(!isMuted)}
                className="text-white hover:bg-white/20"
                data-testid="button-toggle-sound"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20"
                data-testid="button-minimize-chat"
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggle}
                className="text-white hover:bg-white/20"
                data-testid="button-close-chatbot"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <>
            {/* Messages */}
            <CardContent className="p-0">
              <div className="h-80 overflow-y-auto bg-gray-50 dark:bg-gray-900 p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.isBot
                          ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700'
                          : 'bg-blue-500 text-white'
                      }`}
                    >
                      {message.isBot && (
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="h-3 w-3 text-blue-500" />
                          <span className="text-xs font-medium text-blue-600 dark:text-blue-400">SafeBot</span>
                        </div>
                      )}
                      
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      
                      {message.suggestions && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {message.suggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="text-xs h-7 hover-elevate"
                              onClick={() => handleSuggestionClick(suggestion)}
                              data-testid={`button-suggestion-${index}`}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      )}
                      
                      <div className="text-xs opacity-60 mt-2">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 rounded-lg">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </CardContent>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950">
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me about safety..."
                  className="flex-1"
                  data-testid="input-chat-message"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center gap-2 mt-3 text-xs text-gray-500 dark:text-gray-400">
                <HelpCircle className="h-3 w-3" />
                <span>Ask about earthquakes, fires, floods, or emergency kits!</span>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}