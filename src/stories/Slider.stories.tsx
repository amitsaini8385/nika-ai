import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '@/components/ui/Slider';
import { useState } from 'react';

const meta: Meta<typeof Slider> = {
  title: 'UI/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
    },
    min: {
      control: { type: 'number' },
    },
    max: {
      control: { type: 'number' },
    },
    step: {
      control: { type: 'number' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SliderWithState = (args: Partial<typeof Slider>) => {
  const [value, setValue] = useState(args.value || 0.5);
  return <Slider {...args} value={value} onChange={setValue} />;
};

export const Default: Story = {
  render: SliderWithState,
  args: {
    label: 'Temperature',
    description: 'Controls randomness in the response',
    min: 0,
    max: 1,
    step: 0.01,
    value: 0.7,
  },
};

export const Temperature: Story = {
  render: SliderWithState,
  args: {
    label: 'Temperature',
    description: 'Controls randomness. Lower values make responses more focused and deterministic.',
    min: 0,
    max: 2,
    step: 0.01,
    value: 0.7,
  },
};

export const TopP: Story = {
  render: SliderWithState,
  args: {
    label: 'Top P',
    description: 'Controls diversity via nucleus sampling. Lower values focus on more likely tokens.',
    min: 0,
    max: 1,
    step: 0.01,
    value: 1,
  },
};

export const FrequencyPenalty: Story = {
  render: SliderWithState,
  args: {
    label: 'Frequency Penalty',
    description: 'Reduces likelihood of repeating the same line verbatim.',
    min: -2,
    max: 2,
    step: 0.01,
    value: 0,
  },
};
