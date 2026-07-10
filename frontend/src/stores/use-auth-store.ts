import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import * as SecureStore from "expo-secure-store";
import { TUser } from "@/types";
import { DEFAULT_LOCALE } from "@/constants/general";

const secureStorage = {
  getItem: async (key: string) => {
    return await SecureStore.getItemAsync(key);
  },
  setItem: async (key: string, value: string) => {
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: async (key: string) => {
    await SecureStore.deleteItemAsync(key);
  },
};

type ViewType = "signIn" | "signUp";

type TAuthView = {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  switchToSignIn: () => void;
  switchToSignUp: () => void;
};

export const useAuthView = create<TAuthView>((set) => ({
  currentView: "signIn",
  setCurrentView: (currentView) => {
    set({ currentView });
  },
  switchToSignIn: () => {
    set({ currentView: "signIn" });
  },
  switchToSignUp: () => {
    set({ currentView: "signUp" });
  },
}));

type TUsersStore = {
  users: TUser[];
  setUsers: (users: TUser[]) => void;
};

export const useUsersStore = create<TUsersStore>((set, get) => ({
  users: [],
  setUsers: (users) => set({ users }),
}));

type TCurrentUserStore = {
  currentUser: TUser | null;
  token: string | null;
  locale: string;
  isHydrated: boolean;
  setCurrentUser: (user: TUser | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  setLocale: (locale: string) => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useCurrentUserStore = create<TCurrentUserStore>()(
  persist(
    (set, get) => ({
      currentUser: null,
      token: null,
      locale: DEFAULT_LOCALE,
      isHydrated: false,

      setCurrentUser: (user) => {
        set({ currentUser: user });
      },

      setToken: (token) => {
        set({ token });
      },

      setLocale: (locale) => {
        set({ locale });
      },

      setHydrated: (hydrated) => {
        set({ isHydrated: hydrated });
      },

      logout: () => {
        set({ currentUser: null, token: null, locale: DEFAULT_LOCALE });
        SecureStore.deleteItemAsync("current-user-storage");
      },

      isAuthenticated: () => {
        const { token } = get();
        return !!token;
      },
    }),
    {
      name: "current-user-storage",
      storage: createJSONStorage(() => secureStorage),
      partialize: (state) => ({
        currentUser: state.currentUser,
        token: state.token,
        locale: state.locale,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
