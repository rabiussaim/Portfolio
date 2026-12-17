import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light')
  );

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    document.documentElement.classList.toggle('light', nextLight);
    try {
      localStorage.setItem('theme', nextLight ? 'light' : 'dark');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', nextLight ? '#f3f6fb' : '#0f172a');
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-2.5 rounded-lg border border-border-primary bg-bg-card hover:border-blue-500/40 text-text-muted hover:text-text-primary transition-all duration-300 flex items-center justify-center cursor-pointer shadow-sm relative overflow-hidden"
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        <Sun
          size={20}
          className={`absolute transition-all duration-300 ${
            isLight ? 'rotate-0 scale-100 opacity-100 text-amber-500' : 'rotate-90 scale-0 opacity-0'
          }`}
        />
        <Moon
          size={20}
          className={`absolute transition-all duration-300 ${
            isLight ? '-rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100 text-blue-400'
          }`}
        />
      </div>
    </button>
  );
}
