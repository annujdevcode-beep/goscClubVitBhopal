export interface ApplicationInput {
  name: string;
  email: string;
  phone: string;
  team: string;
}

export interface Application extends ApplicationInput {
  id: string;
  submittedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  message: string;
  history?: ChatMessage[];
}

export interface ChatCta {
  label: string;
  url: string;
}

export interface ChatResponse {
  reply: string;
  cta?: ChatCta;
  matchedTopic?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string>;
}
