/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#1B1A17",
    background: "#FAFAFA",

    backgroundElement: "#F4F4F5",
    backgroundSelected: "#E4E4E7",

    textSecondary: "#71717A",
    border: "#E4E4E7",
    shadow: "#1B1A17",

    primary: "#1B1A17",
    primaryPressed: "#27272A",
    primaryText: "#FFFFFF",
    buttonText: "#F0A500",

    danger: "#EF4444",
    success: "#22C55E",
  },

  dark: {
    text: "#FAFAFA",
    background: "#1B1A17",

    backgroundElement: "#18181B",
    backgroundSelected: "#27272A",

    textSecondary: "#A1A1AA",
    border: "#27272A",
    shadow: "#1B1A17",

    primary: "#FAFAFA",
    primaryPressed: "#E4E4E7",
    primaryText: "#1B1A17",
    buttonText: "#1B1A17",

    danger: "#F87171",
    success: "#4ADE80",
  },
} as const;

export type ThemeColor = (typeof Colors)[keyof typeof Colors];

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
