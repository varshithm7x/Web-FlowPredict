import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Ponder, Vote, Notification } from '@/types';

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  
  // Ponders state
  ponders: Ponder[];
  featuredPonders: Ponder[];
  userVotes: Vote[];
  
  // UI state
  sidebarOpen: boolean;
  notifications: Notification[];
  unreadCount: number;
  
  // Actions
  setUser: (user: User | null) => void;
  setPonders: (ponders: Ponder[]) => void;
  addPonder: (ponder: Ponder) => void;
  updatePonder: (id: string, updates: Partial<Ponder>) => void;
  setFeaturedPonders: (ponders: Ponder[]) => void;
  addVote: (vote: Vote) => void;
  setUserVotes: (votes: Vote[]) => void;
  setSidebarOpen: (open: boolean) => void;
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      ponders: [],
      featuredPonders: [],
      userVotes: [],
      sidebarOpen: false,
      notifications: [],
      unreadCount: 0,

      // Actions
      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user 
      }),

      setPonders: (ponders) => set({ ponders }),

      addPonder: (ponder) => set((state) => ({
        ponders: [ponder, ...state.ponders]
      })),

      updatePonder: (id, updates) => set((state) => ({
        ponders: state.ponders.map((ponder) =>
          ponder.id === id ? { ...ponder, ...updates } : ponder
        )
      })),

      setFeaturedPonders: (featuredPonders) => set({ featuredPonders }),

      addVote: (vote) => set((state) => ({
        userVotes: [vote, ...state.userVotes]
      })),

      setUserVotes: (userVotes) => set({ userVotes }),

      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),

      addNotification: (notification) => set((state) => ({
        notifications: [notification, ...state.notifications],
        unreadCount: state.unreadCount + 1
      })),

      markNotificationAsRead: (id) => set((state) => ({
        notifications: state.notifications.map((notification) =>
          notification.id === id 
            ? { ...notification, read: true }
            : notification
        ),
        unreadCount: Math.max(0, state.unreadCount - 1)
      })),

      markAllNotificationsAsRead: () => set((state) => ({
        notifications: state.notifications.map((notification) => ({
          ...notification,
          read: true
        })),
        unreadCount: 0
      })),
    }),
    {
      name: 'flowpredict-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        userVotes: state.userVotes,
        notifications: state.notifications,
        unreadCount: state.unreadCount,
      }),
    }
  )
);
