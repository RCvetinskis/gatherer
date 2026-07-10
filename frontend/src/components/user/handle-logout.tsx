import React from "react";
import { Alert, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import CustomBtn from "../ui/custom-btn";
import { useCurrentUserStore } from "@/stores/use-auth-store";

type Props = {};

const HandleLogout = (props: Props) => {
  const { currentUser, logout } = useCurrentUserStore();
  console.log("currentUSer:", currentUser);
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          try {
            // Perform logout
            logout();

            // Navigate to auth screen
            router.replace("/auth");
          } catch (error) {
            console.error("Logout error:", error);
            Alert.alert("Error", "Failed to logout. Please try again.");
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <CustomBtn title="Log out" handlePress={handleLogout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});

export default HandleLogout;
