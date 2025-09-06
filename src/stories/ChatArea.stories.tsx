import type { Meta, StoryObj } from '@storybook/react';
import { ChatArea } from '@/components/ChatArea';
import { AppProvider } from '@/context/AppContext';

const meta: Meta<typeof ChatArea> = {
  title: 'Components/ChatArea',
  component: ChatArea,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="h-screen">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithMessages: Story = {
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="h-screen">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};
