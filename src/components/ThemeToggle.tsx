'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function ThemeToggle() {
  const { state, dispatch } = useApp();
  
  const handleToggle = () => {
    console.log('Theme toggle clicked, current theme:', state.isDarkMode ? 'dark' : 'light');
    dispatch({ type: 'TOGGLE_THEME' });
  };
  
  return (
    <motion.button
      onClick={handleToggle}
      className="relative p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200 shadow-sm hover:shadow-md"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={state.isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <motion.div
        className="relative w-5 h-5"
        initial={false}
        animate={{ rotate: state.isDarkMode ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {state.isDarkMode ? (
          <Moon className="w-5 h-5" />
        ) : (
          <Sun className="w-5 h-5" />
        )}
      </motion.div>
    </motion.button>
  );
}