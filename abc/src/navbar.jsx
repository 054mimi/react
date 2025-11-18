import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import Button from './Button';

function Navbar() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">PLP Task Manager</h1>
        <Button variant="secondary" onClick={toggleTheme}>
          Toggle Theme
        </Button>
      </div>
    </nav>
  );
}

export default Navbar;
