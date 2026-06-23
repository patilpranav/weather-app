import { Link } from 'react-router-dom';
import { useTheme } from './theme-provider';
import { Moon, Sun } from 'lucide-react';

const Header = () => {
  const { theme, setTheme } = useTheme();

  return (
    <header className="bg-background/80 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 flex justify-between items-center backdrop-blur px-4 py-2 border-b">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link to="/">
          <img src="/vite.svg" alt="Weather App Logo" className="h-8 w-8 mr-2" />
        </Link>
        <div>
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="relative w-6 h-6 cursor-pointer"
              aria-label="Toggle theme"
            >
              <Sun className={`absolute inset-0 w-6 h-6 text-yellow-600 transition-all duration-500 ${theme === 'dark' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
              <Moon className={`absolute inset-0 w-6 h-6 text-blue-600 transition-all duration-500 ${theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
            </button>
        </div>
      </div>
    </header>
  )
}

export default Header;
