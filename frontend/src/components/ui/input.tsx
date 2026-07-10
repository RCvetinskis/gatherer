import { TextInput, TextInputProps, useColorScheme } from "react-native";
import { Colors } from "@/constants/theme";
import { formStyles } from "@/styles/form-styles";

export function Input(props: TextInputProps) {
  const scheme = useColorScheme();

  const colors = Colors[scheme === "dark" ? "dark" : "light"];

  return (
    <TextInput
      {...props}
      style={[
        formStyles.input,
        {
          backgroundColor: colors.backgroundElement,
          color: colors.text,
          borderColor: colors.border,
          shadowColor: colors.shadow,
        },
      ]}
      placeholderTextColor={colors.textSecondary}
    />
  );
}
