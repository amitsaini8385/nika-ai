import type { Meta, StoryObj } from '@storybook/react';
import { PromptEditor } from '@/components/PromptEditor';
import { AppProvider } from '@/context/AppContext';

const meta: Meta<typeof PromptEditor> = {
  title: 'Components/PromptEditor',
  component: PromptEditor,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="w-full max-w-2xl">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCustomHeight: Story = {
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="w-full max-w-2xl h-96">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};
