import type { Meta, StoryObj } from '@storybook/react';
import { AppProvider } from '@/context/AppContext';
import { ModelSelector } from '@/components/ModelSelector';
import { ParametersPanel } from '@/components/ParametersPanel';
import { PromptEditor } from '@/components/PromptEditor';
import { ChatArea } from '@/components/ChatArea';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Model } from '@/types';

const meta: Meta = {
  title: 'App/Full Interface',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockModels: Model[] = [
  {
    id: 'gpt-4',
    name: 'GPT-4',
    description: 'Most capable model for complex tasks',
    provider: 'OpenAI',
    maxTokens: 8192,
    capabilities: ['text', 'reasoning', 'analysis'],
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    description: 'Fast and efficient for most tasks',
    provider: 'OpenAI',
    maxTokens: 4096,
    capabilities: ['text', 'chat'],
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    description: 'Anthropic\'s most powerful model',
    provider: 'Anthropic',
    maxTokens: 200000,
    capabilities: ['text', 'analysis', 'reasoning'],
  },
];

const FullInterface = () => (
  <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
    {/* Header */}
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI Chat Interface</h1>
        <ThemeToggle />
      </div>
    </header>

    {/* Main Content */}
    <div className="flex-1 flex overflow-hidden">
      {/* Left Sidebar */}
      <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 space-y-8 overflow-y-auto">
        {/* Model Selection */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Model Selection</h2>
          <ModelSelector models={mockModels} />
        </div>

        {/* Parameters */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Parameters</h2>
          <ParametersPanel />
        </div>

        {/* Prompt Editor */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Prompt</h2>
          <PromptEditor />
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1">
        <ChatArea />
      </div>
    </div>
  </div>
);

export const Default: Story = {
  render: () => (
    <AppProvider>
      <FullInterface />
    </AppProvider>
  ),
};

export const LightMode: Story = {
  render: () => (
    <AppProvider>
      <div className="light">
        <FullInterface />
      </div>
    </AppProvider>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <AppProvider>
      <div className="dark">
        <FullInterface />
      </div>
    </AppProvider>
  ),
};
