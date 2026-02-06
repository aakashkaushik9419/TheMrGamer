// ThemeSwitcher.jsx
import { Settings2 } from 'lucide-react'; // modern gear icon from Lucide
import { useEffect, useState } from 'react';

const themes = [
  { id: 'theme-neodarkpulse', name: 'Default' },
  { id: 'theme-bluepurple', name: 'Twilight Horizon' },
  { id: 'theme-limeyellow', name: 'Citrus Burst' },
  { id: 'theme-cyanpink', name: 'Bubblegum Breeze' },
  { id: 'theme-yellowrose', name: 'Sunset Bloom' },
  { id: 'theme-purplepink', name: 'Mystic Orchid' },
  { id: 'theme-tealblue', name: 'Ocean Drift' },
];

const ThemeToggler = () => {
  const [currentTheme, setCurrentTheme] = useState('theme-dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'theme-dark';
    setCurrentTheme(savedTheme);
    document.body.classList.add(savedTheme);
  }, []);

  const handleChange = () => {
    const currentIndex = themes.findIndex(t => t.id === currentTheme);
    const nextTheme = themes[(currentIndex + 1) % themes.length].id;
    document.body.classList.remove(currentTheme);
    document.body.classList.add(nextTheme);
    setCurrentTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 group">
      <button
        onClick={handleChange}
        className="p-3 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 transition-all relative"
        title={`Switch to: ${themes[(themes.findIndex(t => t.id === currentTheme) + 1) % themes.length].name}`}
      >
        <Settings2 className="w-5 h-5" />
        <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1 text-xs bg-black text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {themes.find(t => t.id === currentTheme)?.name}
        </span>
      </button>
    </div>
  );
};

export default ThemeToggler;
