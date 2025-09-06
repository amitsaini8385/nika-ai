import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from '@/components/ui/Modal';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: { type: 'boolean' },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ModalWithState = (args: Partial<typeof Modal>) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="space-y-4">
          <p>This is a modal content. You can put any content here.</p>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export const Default: Story = {
  render: ModalWithState,
  args: {
    title: 'Modal Title',
    size: 'md',
  },
};

export const Small: Story = {
  render: ModalWithState,
  args: {
    title: 'Small Modal',
    size: 'sm',
  },
};

export const Large: Story = {
  render: ModalWithState,
  args: {
    title: 'Large Modal',
    size: 'lg',
  },
};

export const ExtraLarge: Story = {
  render: ModalWithState,
  args: {
    title: 'Extra Large Modal',
    size: 'xl',
  },
};

export const WithoutTitle: Story = {
  render: ModalWithState,
  args: {
    size: 'md',
  },
};
