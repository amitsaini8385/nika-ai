'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { Slider } from './ui/Slider';
import { Thermometer, Hash, Target, Zap, Settings } from 'lucide-react';

export function ParametersPanel() {
  const { state, dispatch } = useApp();
  
  const handleParameterChange = (key: string, value: number) => {
    dispatch({
      type: 'SET_PARAMETERS',
      payload: { [key]: value }
    });
  };
  
  const parameters = [
    {
      key: 'temperature',
      label: 'Temperature',
      description: 'Controls randomness. Lower values make responses more focused and deterministic.',
      icon: Thermometer,
      min: 0,
      max: 2,
      step: 0.01,
      value: state.parameters.temperature,
    },
    {
      key: 'topP',
      label: 'Top P',
      description: 'Controls diversity via nucleus sampling. Lower values focus on more likely tokens.',
      icon: Target,
      min: 0,
      max: 1,
      step: 0.01,
      value: state.parameters.topP,
    },
    {
      key: 'frequencyPenalty',
      label: 'Frequency Penalty',
      description: 'Reduces likelihood of repeating the same line verbatim.',
      icon: Zap,
      min: -2,
      max: 2,
      step: 0.01,
      value: state.parameters.frequencyPenalty,
    },
    {
      key: 'presencePenalty',
      label: 'Presence Penalty',
      description: 'Increases likelihood of talking about new topics.',
      icon: Settings,
      min: -2,
      max: 2,
      step: 0.01,
      value: state.parameters.presencePenalty,
    },
  ];
  
  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="space-y-6">
        {/* Max Tokens Input */}
        <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Hash className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                Max Tokens
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Maximum number of tokens to generate
              </p>
            </div>
          </div>
          <div className="relative">
            <input
              type="number"
              value={state.parameters.maxTokens}
              onChange={(e) => handleParameterChange('maxTokens', Number(e.target.value))}
              min={1}
              max={8192}
              className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-teal-500 rounded-full"></div>
            </div>
          </div>
        </div>
        
        {/* Parameter Sliders */}
        {parameters.map((param, index) => (
          <motion.div
            key={param.key}
            className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <param.icon className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {param.label}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {param.description}
                </p>
              </div>
            </div>
            <Slider
              value={param.value}
              onChange={(value) => handleParameterChange(param.key, value)}
              min={param.min}
              max={param.max}
              step={param.step}
              className="px-1"
            />
          </motion.div>
        ))}
      </div>
      
      {/* Reset Button */}
      <motion.button
        onClick={() => {
          dispatch({
            type: 'SET_PARAMETERS',
            payload: {
              temperature: 0.7,
              maxTokens: 1000,
              topP: 1,
              frequencyPenalty: 0,
              presencePenalty: 0,
            }
          });
        }}
        className="w-full p-3 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-all duration-200 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Reset to Defaults
      </motion.button>
    </motion.div>
  );
}