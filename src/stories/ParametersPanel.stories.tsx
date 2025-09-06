import type { Meta, StoryObj } from '@storybook/react';
import { ParametersPanel } from '@/components/ParametersPanel';
import { AppProvider } from '@/context/AppContext';

const meta: Meta<typeof ParametersPanel> = {
  title: 'Components/ParametersPanel',
  component: ParametersPanel,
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
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCustomBackground: Story = {
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="w-full max-w-md bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};
