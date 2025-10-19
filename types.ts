
export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface UserContext {
  branch: string;
  year: string;
}
