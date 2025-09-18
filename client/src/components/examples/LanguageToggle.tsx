import { useState } from 'react';
import LanguageToggle from '../LanguageToggle';

export default function LanguageToggleExample() {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi'>('en');

  const translations = {
    en: {
      title: "Language Selector",
      description: "Choose your preferred language for the disaster preparedness platform",
      welcome: "Welcome to SafetyHeroes!",
      features: "Platform Features:",
      feature1: "Interactive safety training modules",
      feature2: "Real-time disaster alerts",
      feature3: "Gamified learning experience",
      feature4: "AI-powered safety chatbot"
    },
    hi: {
      title: "भाषा चयनकर्ता",
      description: "आपदा तैयारी प्लेटफॉर्म के लिए अपनी पसंदीदा भाषा चुनें",
      welcome: "सेफ्टीहीरोज में आपका स्वागत है!",
      features: "प्लेटफॉर्म की विशेषताएं:",
      feature1: "इंटरैक्टिव सुरक्षा प्रशिक्षण मॉड्यूल",
      feature2: "रियल-टाइम आपदा अलर्ट",
      feature3: "गेमिफाइड लर्निंग एक्सपीरियंस",
      feature4: "AI-संचालित सुरक्षा चैटबॉट"
    }
  };

  const currentTranslations = translations[selectedLanguage];

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-display font-bold mb-2">
              {currentTranslations.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {currentTranslations.description}
            </p>
          </div>
          
          <LanguageToggle onLanguageChange={setSelectedLanguage} />
        </div>
        
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-xl font-display font-bold mb-4 text-primary">
            {currentTranslations.welcome}
          </h3>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">
              {currentTranslations.features}
            </h4>
            
            <ul className="space-y-2 text-muted-foreground">
              <li>• {currentTranslations.feature1}</li>
              <li>• {currentTranslations.feature2}</li>
              <li>• {currentTranslations.feature3}</li>
              <li>• {currentTranslations.feature4}</li>
            </ul>
          </div>
          
          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Selected Language:</strong> {selectedLanguage === 'en' ? 'English 🇺🇸' : 'हिंदी 🇮🇳'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}