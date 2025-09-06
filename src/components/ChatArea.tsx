'use client';

import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Trash2, Download, Sparkles, Bot, User, MessageSquare } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ChatBubble } from './ui/ChatBubble';
import { Button } from './ui/Button';

export function ChatArea() {
  const { state, dispatch } = useApp();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [state.messages]);
  
  const handleSendMessage = async () => {
    if (!state.currentPrompt.trim() || !state.selectedModel) return;
    
    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user' as const,
      content: state.currentPrompt,
      timestamp: new Date(),
    };
    
    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    dispatch({ type: 'SET_PROMPT', payload: '' });
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Simulate AI response
    setTimeout(() => {
      const modelName = state.selectedModel?.name || 'Unknown Model';
      const aiMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant' as const,
        content: `This is a simulated response from ${modelName}. In a real application, this would be an actual AI response based on your prompt and the selected parameters.\n\nYour prompt was: "${userMessage.content}"\n\nModel: ${modelName}\nTemperature: ${state.parameters.temperature}\nMax Tokens: ${state.parameters.maxTokens}`,
        timestamp: new Date(),
        model: modelName,
      };
      
      dispatch({ type: 'ADD_MESSAGE', payload: aiMessage });
      dispatch({ type: 'SET_LOADING', payload: false });
    }, 2000);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const handleClearChat = () => {
    dispatch({ type: 'CLEAR_CHAT' });
  };
  
  const handleDownloadChat = () => {
    const chatData = {
      messages: state.messages,
      model: state.selectedModel,
      parameters: state.parameters,
      timestamp: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  return (
    <div className="flex flex-col h-[600px]">
      {/* Modern Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200/20 dark:border-gray-700/30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              AI Chat
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {state.selectedModel ? state.selectedModel.name : 'Select a model to start'}
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadChat}
            disabled={state.messages.length === 0}
            className="hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearChat}
            disabled={state.messages.length === 0}
            className="hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear
          </Button>
        </div>
      </div>
      
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50 dark:bg-gray-800">
        <AnimatePresence>
          {state.messages.length === 0 ? (
            <motion.div
              className="flex items-center justify-center h-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center max-w-md">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Start a conversation
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Select an AI model and enter your prompt to begin chatting
                </p>
                <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 dark:text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Bot className="w-4 h-4" />
                    <span>AI Assistant</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>You</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              {state.messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <ChatBubble
                    message={message}
                    onCopy={(content) => console.log('Copied:', content)}
                    onDownload={(message) => console.log('Downloaded:', message)}
                  />
                </motion.div>
              ))}
              {state.isLoading && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {state.selectedModel?.name} is thinking...
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>
      
      {/* Modern Input Area */}
      <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="flex space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={state.currentPrompt}
              onChange={(e) => dispatch({ type: 'SET_PROMPT', payload: e.target.value })}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              className="w-full p-4 pr-12 border border-gray-200 dark:border-gray-700 rounded-2xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
              disabled={!state.selectedModel || state.isLoading}
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Send className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!state.currentPrompt.trim() || !state.selectedModel || state.isLoading}
            isLoading={state.isLoading}
            className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200"
          >
            {!state.isLoading && <Send className="w-5 h-5" />}
          </Button>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>Press Enter to send, Shift+Enter for new line</span>
          <span>{state.currentPrompt.length} characters</span>
        </div>
      </div>
    </div>
  );
}