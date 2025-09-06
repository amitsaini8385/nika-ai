import type { Preview } from '@storybook/nextjs-vite'
import '../src/app/globals.css'
import { AppProvider } from '../src/context/AppContext'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};

export default preview;