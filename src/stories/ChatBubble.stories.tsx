import type { Meta, StoryObj } from '@storybook/react';
import { ChatBubble } from '@/components/ui/ChatBubble';
import { Message } from '@/types';

const meta: Meta<typeof ChatBubble> = {
  title: 'UI/ChatBubble',
  component: ChatBubble,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    message: {
      control: { type: 'object' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const userMessage: Message = {
  id: 'user-1',
  role: 'user',
  content: 'Hello! Can you help me with a coding problem?',
  timestamp: new Date(),
};

const assistantMessage: Message = {
  id: 'assistant-1',
  role: 'assistant',
  content: 'Of course! I\'d be happy to help you with your coding problem. What specific issue are you working on? Please share the code or describe the problem you\'re facing, and I\'ll do my best to assist you.',
  timestamp: new Date(),
  model: 'GPT-4',
};

const longMessage: Message = {
  id: 'assistant-2',
  role: 'assistant',
  content: `Here's a comprehensive solution to your problem:

1. **First, identify the issue**: Look for syntax errors, logic problems, or missing dependencies.

2. **Debug step by step**: Use console.log statements or a debugger to trace through your code execution.

3. **Check your data**: Verify that your variables contain the expected values at each step.

4. **Test edge cases**: Make sure your code handles unexpected inputs gracefully.

5. **Refactor if needed**: Sometimes the best solution is to rewrite parts of your code for better clarity and maintainability.

Would you like me to look at your specific code and provide more targeted advice?`,
  timestamp: new Date(),
  model: 'Claude 3 Opus',
};

export const UserMessage: Story = {
  args: {
    message: userMessage,
  },
};

export const AssistantMessage: Story = {
  args: {
    message: assistantMessage,
  },
};

export const LongMessage: Story = {
  args: {
    message: longMessage,
  },
};

export const CodeMessage: Story = {
  args: {
    message: {
      id: 'assistant-3',
      role: 'assistant',
      content: `Here's the corrected code:

\`\`\`javascript
function calculateTotal(items) {
  return items.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);
}

// Usage example
const cartItems = [
  { name: 'Apple', price: 1.50, quantity: 3 },
  { name: 'Banana', price: 0.80, quantity: 5 }
];

const total = calculateTotal(cartItems);
console.log(\`Total: $\${total.toFixed(2)}\`);
\`\`\`

The main issues were:
- Missing return statement in the reduce function
- Incorrect variable naming
- Missing error handling for edge cases`,
      timestamp: new Date(),
      model: 'GPT-4',
    },
  },
};
