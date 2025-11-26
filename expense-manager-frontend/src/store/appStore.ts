import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppSettings } from '@/types';
import { STORAGE_KEYS } from '@/constants';

interface AppState {
  settings: AppSettings;
  isSidebarOpen: boolean;
  isLoading: boolean;
}

interface AppActions {
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setCurrency: (currency: string) => void;
  setDateFormat: (format: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  setLoading: (loading: boolean) => void;
}

type AppStore = AppState & AppActions;

const defaultSettings: AppSettings = {
  theme: 'light',
  currency: 'INR',
  dateFormat: 'dd/MM/yyyy',
  sidebarCollapsed: false,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      settings: defaultSettings,
      isSidebarOpen: true,
      isLoading: false,

      // Actions
      toggleTheme: () => {
        const { settings } = get();
        const newTheme = settings.theme === 'light' ? 'dark' : 'light';
        
        // Update document class for Tailwind dark mode
        if (newTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        
        set({
          settings: { ...settings, theme: newTheme },
        });
      },

      setTheme: (theme: 'light' | 'dark') => {
        const { settings } = get();
        
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        
        set({
          settings: { ...settings, theme },
        });
      },

      toggleSidebar: () => {
        set((state) => ({
          isSidebarOpen: !state.isSidebarOpen,
          settings: {
            ...state.settings,
            sidebarCollapsed: state.isSidebarOpen,
          },
        }));
      },

      setSidebarOpen: (open: boolean) => {
        set({
          isSidebarOpen: open,
          settings: { ...get().settings, sidebarCollapsed: !open },
        });
      },

      setCurrency: (currency: string) => {
        const { settings } = get();
        set({
          settings: { ...settings, currency },
        });
      },

      setDateFormat: (format: string) => {
        const { settings } = get();
        set({
          settings: { ...settings, dateFormat: format },
        });
      },

      updateSettings: (newSettings: Partial<AppSettings>) => {
        const { settings } = get();
        set({
          settings: { ...settings, ...newSettings },
        });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: STORAGE_KEYS.SETTINGS,
      partialize: (state) => ({
        settings: state.settings,
        isSidebarOpen: state.isSidebarOpen,
      }),
      onRehydrateStorage: () => (state) => {
        // Apply theme on rehydration
        if (state?.settings.theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
    }
  )
);
