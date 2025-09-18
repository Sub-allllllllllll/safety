import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold mb-4">Theme Toggle</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Switch between light, dark, and system theme modes
          </p>
          
          <ThemeToggle />
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-display font-bold text-lg mb-4">Light Mode Features</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Bright, cheerful colors</li>
              <li>• Easy reading in daylight</li>
              <li>• Kid-friendly appearance</li>
              <li>• High contrast text</li>
            </ul>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-display font-bold text-lg mb-4">Dark Mode Features</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Easy on eyes in low light</li>
              <li>• Battery saving on OLED screens</li>
              <li>• Modern sleek appearance</li>
              <li>• Reduced eye strain</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}