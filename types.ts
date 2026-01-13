
export interface Lesson {
  id: string;
  title: string;
  category: string;
  content: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface SearchSource {
  title: string;
  uri: string;
}
