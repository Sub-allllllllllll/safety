import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages, ChevronDown } from "lucide-react";

type Language = 'en' | 'hi';

interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

interface LanguageToggleProps {
  className?: string;
  onLanguageChange?: (language: Language) => void;
}

export default function LanguageToggle({ className = "", onLanguageChange }: LanguageToggleProps) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  const languages: LanguageOption[] = [
    {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      flag: '🇺🇸'
    },
    {
      code: 'hi',
      name: 'Hindi',
      nativeName: 'हिंदी',
      flag: '🇮🇳'
    }
  ];

  const handleLanguageChange = (languageCode: Language) => {
    setCurrentLanguage(languageCode);
    onLanguageChange?.(languageCode);
    console.log(`Language changed to: ${languageCode}`);
    
    // todo: remove mock functionality - replace with actual i18n integration
    // Example: i18n.changeLanguage(languageCode);
  };

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === currentLanguage) || languages[0];
  };

  const currentLang = getCurrentLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`hover-elevate transition-all duration-300 ${className}`}
          data-testid="button-language-toggle"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">{currentLang.flag}</span>
            <div className="hidden sm:flex items-center gap-1">
              <Languages className="h-4 w-4" />
              <span className="text-sm font-medium">{currentLang.name}</span>
            </div>
            <ChevronDown className="h-3 w-3" />
          </div>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-48">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className={`cursor-pointer hover-elevate ${
              currentLanguage === language.code 
                ? 'bg-primary/10 text-primary' 
                : ''
            }`}
            data-testid={`option-language-${language.code}`}
          >
            <div className="flex items-center gap-3 w-full">
              <span className="text-lg">{language.flag}</span>
              <div className="flex-1">
                <div className="font-medium">{language.name}</div>
                <div className="text-xs text-muted-foreground">
                  {language.nativeName}
                </div>
              </div>
              {currentLanguage === language.code && (
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              )}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}