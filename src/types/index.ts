export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export interface Photo {
  id: number;
  src: string;
  alt: string;
  title?: string;
  description?: string;
}

export interface Promise {
  id: number;
  title: string;
  text: string;
  description: string;
  icon: string;
}

export interface Video {
  id: number;
  title: string;
  poster: string;
  src: string;
}

export interface Song {
  id: number;
  title: string;
  artist: string;
  src: string;
}

export interface FoodItem {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
}

export interface DressItem {
  id: number;
  name: string;
  description: string;
  image: string;
  occasion: string;
}

export interface Shayari {
  id: number;
  title: string;
  lines: string[];
  author: string;
}