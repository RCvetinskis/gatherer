import { DarkTheme, DefaultTheme, Redirect, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import {
  ActivityIndicator,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { ThemedView } from "@/components/themed-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCurrentUserStore } from "@/stores/use-auth-store";
import { useEffect, useState } from "react";
import Toast from "react-native-toast-message";
import { ToastWrapper } from "@/components/toast-wrapper";

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const [isReady, setIsReady] = useState(false);
  const { currentUser, isHydrated } = useCurrentUserStore();
  useEffect(() => {
    if (isHydrated) {
      setIsReady(true);
    }
  }, [isHydrated]);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!currentUser) return <Redirect href="/auth" />;
}
export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <ToastWrapper>
        <AnimatedSplashOverlay />
        <RootNavigator />

        <ThemedView style={styles.container}>
          <SafeAreaView style={styles.safeArea}>
            <AppTabs />
          </SafeAreaView>
        </ThemedView>
      </ToastWrapper>
    </ThemeProvider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.two,
    maxWidth: MaxContentWidth,
  },
});
