import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Toast from "react-native-toast-message";

import { Input } from "@/components/ui/input";
import { SignupForm, signupSchema } from "@/schemas/auth-schema";
import CustomBtn from "@/components/ui/custom-btn";
import { api } from "@/lib/api-handler";
import { useAuthView } from "@/stores/use-auth-store";

export default function SignUp() {
  const { switchToSignIn } = useAuthView();
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignupForm) => {
    try {
      setIsLoading(true);

      const response = await api.post("/users", {
        user: {
          email: data.email,
          username: data.username,
          password: data.password,
          password_confirmation: data.password,
        },
      });
      switchToSignIn();

      setTimeout(() => {
        Toast.show({
          type: "success",
          text1: "🎉 Success!",
          text2:
            response.data?.message ||
            "Account created successfully! Please login.",
          position: "top",
          visibilityTime: 4000,
          autoHide: true,
          topOffset: 30,
          bottomOffset: 40,
        });
      }, 100);
    } catch (error: any) {
      Toast.show({
        type: "error",
        text1: "❌ Error",
        text2: error.message,
        position: "top",
        visibilityTime: 4000,
        autoHide: true,
        topOffset: 30,
        bottomOffset: 40,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Create account</Text>

          <Text style={styles.subtitle}>Sign up to get started</Text>

          {/* Email */}
          <Text style={styles.label}>Email</Text>

          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <Input
                placeholder="example@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />

          {errors.email && (
            <Text style={styles.error}>{errors.email.message}</Text>
          )}

          {/* Username */}
          <Text style={styles.label}>Username</Text>

          <Controller
            control={control}
            name="username"
            render={({ field }) => (
              <Input
                placeholder="Username"
                autoCapitalize="none"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />

          {errors.username && (
            <Text style={styles.error}>{errors.username.message}</Text>
          )}

          {/* Password */}
          <Text style={styles.label}>Password</Text>

          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <Input
                placeholder="Password"
                secureTextEntry
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />

          {errors.password && (
            <Text style={styles.error}>{errors.password.message}</Text>
          )}

          <CustomBtn
            title={isLoading ? "Creating Account..." : "Create Account"}
            handlePress={handleSubmit(onSubmit)}
            disabled={isLoading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 6,
  },

  card: {
    padding: 6,
    gap: 4,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    opacity: 0.6,
    marginBottom: 24,
    textAlign: "center",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 6,
  },

  error: {
    color: "#FF3B30",
    fontSize: 13,
    marginTop: 4,
    marginLeft: 8,
  },
});
