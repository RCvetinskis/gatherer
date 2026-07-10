import { Colors, ThemeColor } from "@/constants/theme";
import { Text, Pressable, StyleSheet, useColorScheme } from "react-native";

type Props = {
  title: string;
  handlePress: () => void;
  disabled?: boolean;
};

const CustomBtn = ({ title, handlePress, disabled = false }: Props) => {
  const scheme = useColorScheme();

  const colors = Colors[scheme === "dark" ? "dark" : "light"];

  const styles = createStyles(colors);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

export default CustomBtn;

const createStyles = (colors: ThemeColor) =>
  StyleSheet.create({
    button: {
      height: 52,
      borderRadius: 16,

      backgroundColor: colors.primary,

      alignItems: "center",
      justifyContent: "center",

      marginTop: 20,
    },

    text: {
      color: colors.buttonText,
      fontSize: 16,
      fontWeight: "600",
    },

    pressed: {
      opacity: 0.7,
    },

    disabled: {
      opacity: 0.5,
    },
  });
