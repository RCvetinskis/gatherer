import Toast from "react-native-toast-message";
import { View } from "react-native";

interface ToastWrapperProps {
  children: React.ReactNode;
}

export const ToastWrapper = ({ children }: ToastWrapperProps) => {
  return (
    <View style={{ flex: 1 }}>
      {children}
      <Toast />
    </View>
  );
};
