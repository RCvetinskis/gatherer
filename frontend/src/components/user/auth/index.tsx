import React, { useState, useMemo } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import SignIn from "./sign-in";
import SignUp from "./sign-up";
import { Colors, ThemeColor } from "@/constants/theme";
import { useAuthView } from "@/stores/use-auth-store";

type ViewType = "signIn" | "signUp";

interface ViewsMap {
  signIn: React.ReactNode;
  signUp: React.ReactNode;
}

const views: ViewsMap = {
  signIn: <SignIn />,
  signUp: <SignUp />,
};

const AuthIndex = () => {
  const { currentView, switchToSignIn, switchToSignUp } = useAuthView();
  const scheme = useColorScheme();

  const colors = Colors[scheme === "dark" ? "dark" : "light"];
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={switchToSignIn} style={styles.headerButton}>
          <Text
            style={[
              styles.footerText,
              currentView === "signIn" && styles.activeText,
            ]}
          >
            Sign In
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={switchToSignUp} style={styles.headerButton}>
          <Text
            style={[
              styles.footerText,
              currentView === "signUp" && styles.activeText,
            ]}
          >
            Sign Up
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>{views[currentView]}</View>
    </View>
  );
};

export default AuthIndex;

const createStyles = (colors: ThemeColor) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
    },
    header: {
      flexDirection: "row",
      justifyContent: "center",
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border || "#e0e0e0",
    },
    headerButton: {
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 8,
    },
    footerText: {
      fontSize: 16,
      color: colors.text || "#666",
    },
    activeText: {
      color: colors.buttonText || "#007AFF",
      fontWeight: "bold",
    },
  });
};
