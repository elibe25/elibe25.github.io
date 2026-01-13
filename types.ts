
export type Language = 'pt' | 'en' | 'fr' | 'es';

export interface Lesson {
  id: string;
  icon: string;
  category: Record<Language, string>;
  title: Record<Language, string>;
  content: Record<Language, string>;
  action: Record<Language, string>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface SearchSource {
  title: string;
  uri: string;
}
