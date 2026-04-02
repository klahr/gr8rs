import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language, ThemeName } from '@gr8rs/shared';

interface PortalState {
  theme: ThemeName;
  language: Language;
  setTheme: (theme: ThemeName) => void;
  setLanguage: (language: Language) => void;
}

export const usePortalStore = create<PortalState>()(
  persist(
    (set) => ({
      theme: 'classic',
      language: 'en',
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
    }),
    { name: 'gr8rs-portal' },
  ),
);
