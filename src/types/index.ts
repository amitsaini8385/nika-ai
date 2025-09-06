export interface Model {
  id: string;
  name: string;
  description: string;
  provider: string;
  maxTokens: number;
  capabilities: string[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  model?: string;
}

export interface Parameters {
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  presencePenalty: number;
}

export interface AppState {
  selectedModel: Model | null;
  messages: Message[];
  parameters: Parameters;
  currentPrompt: string;
  isDarkMode: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export type AppAction =
  | { type: 'SET_MODEL'; payload: Model }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_MESSAGES'; payload: Message[] }
  | { type: 'SET_PROMPT'; payload: string }
  | { type: 'SET_PARAMETERS'; payload: Partial<Parameters> }
  | { type: 'TOGGLE_THEME' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_CHAT' };
