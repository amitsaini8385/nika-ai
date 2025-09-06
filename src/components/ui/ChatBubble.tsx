'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, User, Bot, Check, Clock } from 'lucide-react';
import { Message } from '@/types';

interface ChatBubbleProps {
  message: Message;
  onCopy?: (content: string) => void;
  onDownload?: (message: Message) => void;
}

export function ChatBubble({ message, onCopy, onDownload }: ChatBubbleProps) {
  const isUser = message.role === 'user';
  
  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    onCopy?.(message.content);
  };
  
  const handleDownload = () => {
    const data = {
      message: message.content,
      role: message.role,
      timestamp: message.timestamp,
      model: message.model,
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `message-${message.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    onDownload?.(message);
  };
  
  return (
    <motion.div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 ${isUser ? 'ml-4' : 'mr-4'}`}>
          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg ${
            isUser 
              ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
              : 'bg-gradient-to-r from-green-500 to-teal-500'
          }`}>
            {isUser ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
          </div>
        </div>
        
        {/* Message Content */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-6 py-4 rounded-3xl shadow-lg ${
            isUser
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-br-lg'
              : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-lg border border-gray-200 dark:border-gray-700'
          }`}>
            <div className="whitespace-pre-wrap break-words text-sm leading-relaxed">
              {message.content}
            </div>
          </div>
          
          {/* Timestamp and Actions */}
          <div className={`flex items-center mt-2 space-x-2 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
            <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
              <Clock className="w-3 h-3" />
              <span>{message.timestamp.toLocaleTimeString()}</span>
            </div>
            
            {!isUser && (
              <div className="flex space-x-1">
                <button
                  onClick={handleCopy}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
                  aria-label="Copy message"
                >
                  <Copy className="w-3 h-3" />
                </button>
                <button
                  onClick={handleDownload}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all duration-200"
                  aria-label="Download message"
                >
                  <Download className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}