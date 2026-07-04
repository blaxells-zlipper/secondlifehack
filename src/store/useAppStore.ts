import { create } from 'zustand';

interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: 'admin' | 'user';
}

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  addObjectSubmit: (() => void) | null;
  setAddObjectSubmit: (submit: (() => void) | null) => void;
  isPublishingObject: boolean;
  setIsPublishingObject: (loading: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  isLoading: true,
  setIsLoading: (loading) => set({ isLoading: loading }),
  addObjectSubmit: null,
  setAddObjectSubmit: (submit) => set({ addObjectSubmit: submit }),
  isPublishingObject: false,
  setIsPublishingObject: (loading) => set({ isPublishingObject: loading }),
}));
