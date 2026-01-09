
export interface DictionaryEntry {
  word: string;
  translations: string[];
}

export interface DictionaryData {
  geezToAmharic: Record<string, string[]>;
  amharicToGeez: Record<string, string[]>;
}

export type SearchType = 'geez' | 'amharic';

export enum Tab {
  HOME = 'home',
  SEARCH = 'search',
  CATALOG = 'catalog'
}
