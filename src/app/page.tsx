'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ModelSelector } from '@/components/ModelSelector';
import { PromptEditor } from '@/components/PromptEditor';
import { ParametersPanel } from '@/components/ParametersPanel';
import { ChatArea } from '@/components/ChatArea';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Model, Template } from '@/types';
import { Sparkles, Bot, Settings, MessageSquare } from 'lucide-react';

export default function Home() {
  const { } = useApp();
  const [models, setModels] = useState<Model[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [modelsResponse, templatesResponse] = await Promise.all([
          fetch('/api/models'),
          fetch('/api/templates'),
        ]);
        
        const modelsData = await modelsResponse.json();
        const templatesData = await templatesResponse.json();
        
        setModels(modelsData);
        setTemplates(templatesData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
            <Sparkles className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">Loading Nika AI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Modern Header */}
      <header className="sticky top-0 z-50 bg-white bg-opacity-80 dark:bg-gray-900 dark:bg-opacity-80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  Nika AI
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Intelligent Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <MessageSquare className="w-4 h-4" />
                <span>Chat Interface</span>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 overflow-visible">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 overflow-visible">
          {/* Left Sidebar - Modern Design */}
          <div className="xl:col-span-1 space-y-8 relative overflow-visible">
            {/* Model Selection Card */}
            <div className="bg-white bg-opacity-80 dark:bg-gray-900 dark:bg-opacity-80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-lg overflow-visible relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Settings className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  AI Model
                </h2>
              </div>
              <ModelSelector models={models} />
            </div>

            {/* Parameters Card */}
            <div className="bg-white bg-opacity-80 dark:bg-gray-900 dark:bg-opacity-80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-lg relative">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Settings className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Parameters
                </h2>
              </div>
              <ParametersPanel />
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="xl:col-span-3 space-y-6 relative z-0">
            {/* Prompt Editor Card */}
            <div className="bg-white bg-opacity-80 dark:bg-gray-900 dark:bg-opacity-80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-lg">
              <PromptEditor templates={templates} />
            </div>

            {/* Chat Area */}
            <div className="bg-white bg-opacity-80 dark:bg-gray-900 dark:bg-opacity-80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg overflow-hidden">
              <ChatArea />
            </div>
          </div>
        </div>
      </main>

      {/* Modern Footer */}
      <footer className="mt-16 bg-white bg-opacity-80 dark:bg-gray-900 dark:bg-opacity-80 backdrop-blur-xl border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Bot className="w-5 h-5 text-blue-600" />
              <span className="text-gray-900 dark:text-white font-medium">Nika AI</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Powered by Next.js, TypeScript, and Tailwind CSS
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4 text-xs text-gray-500 dark:text-gray-500">
              <span>•</span>
              <span>Modern AI Interface</span>
              <span>•</span>
              <span>Responsive Design</span>
              <span>•</span>
              <span>Dark Mode</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}