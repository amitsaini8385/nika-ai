'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Zap, Brain, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Model } from '@/types';

interface ModelSelectorProps {
  models: Model[];
}

export function ModelSelector({ models }: ModelSelectorProps) {
  const { state, dispatch } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const handleModelSelect = (model: Model) => {
    dispatch({ type: 'SET_MODEL', payload: model });
    setIsOpen(false);
  };
  
  const getModelIcon = (provider: string) => {
    switch (provider.toLowerCase()) {
      case 'openai':
        return <Zap className="w-4 h-4" />;
      case 'anthropic':
        return <Brain className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  
  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 shadow-sm hover:shadow-md"
        aria-label="Select model"
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
            {state.selectedModel ? getModelIcon(state.selectedModel.provider) : <Sparkles className="w-4 h-4 text-white" />}
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              {state.selectedModel?.name || 'Select a model'}
            </div>
            {state.selectedModel && (
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {state.selectedModel.provider}
              </div>
            )}
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl z-[9999] overflow-hidden"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{ maxHeight: '400px' }}
          >
            <div className="max-h-80 overflow-y-auto">
              {models.map((model, index) => (
                <motion.button
                  key={model.id}
                  onClick={() => handleModelSelect(model)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      {getModelIcon(model.provider)}
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {model.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {model.description}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {model.capabilities.slice(0, 2).map((capability) => (
                          <span
                            key={capability}
                            className="px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full"
                          >
                            {capability}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {state.selectedModel?.id === model.id && (
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}