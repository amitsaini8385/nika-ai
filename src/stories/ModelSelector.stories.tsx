import type { Meta, StoryObj } from '@storybook/react';
import { ModelSelector } from '@/components/ModelSelector';
import { AppProvider } from '@/context/AppContext';
import { Model } from '@/types';

const meta: Meta<typeof ModelSelector> = {
  title: 'Components/ModelSelector',
  component: ModelSelector,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="w-full max-w-md">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
  argTypes: {
    models: {
      control: { type: 'object' },
    },
  },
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
  {
    id: 'claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    description: 'Balanced performance and speed',
    provider: 'Anthropic',
    maxTokens: 200000,
    capabilities: ['text', 'analysis'],
  },
];

export const Default: Story = {
  args: {
    models: mockModels,
  },
};

export const WithFewModels: Story = {
  args: {
    models: mockModels.slice(0, 2),
  },
};

export const WithManyModels: Story = {
  args: {
    models: [
      ...mockModels,
      {
        id: 'gemini-pro',
        name: 'Gemini Pro',
        description: 'Google\'s advanced language model',
        provider: 'Google',
        maxTokens: 30720,
        capabilities: ['text', 'multimodal'],
      },
      {
        id: 'llama-2-70b',
        name: 'Llama 2 70B',
        description: 'Meta\'s open-source model',
        provider: 'Meta',
        maxTokens: 4096,
        capabilities: ['text', 'chat'],
      },
    ],
  },
};
