import { Text, Pressable, StyleSheet, Platform } from "react-native";
import { BUTTON_COLOR, BUTTON_RADIUS } from "@/constants/theme";

type Props = {
  title: string;
  isActive?: boolean;
  // Marks the current choice in a group, such as the selected operator.
  isSelected?: boolean;
  // Lines the title may wrap to before it is shrunk to fit. The button must
  // be tall enough for them (see TWO_LINE_ELEMENT_HEIGHT).
  numberOfLines?: number;
  onPress: () => void;
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    borderRadius: BUTTON_RADIUS,
    backgroundColor: BUTTON_COLOR,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    // Clips the Android ripple to the rounded corners.
    overflow: "hidden",
  },
  // Android shows a ripple instead; iOS and web dim the button.
  buttonPressed: {
    opacity: 0.6,
  },
  buttonSelected: {
    borderWidth: 3,
    borderColor: "black",
  },
  buttonInactive: {
    backgroundColor: "#E0E0E0",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.2,
    textAlign: "center",
  },
  buttonTextInactive: {
    color: "#9E9E9E",
  },
});

export function AppButton({
  title,
  isActive = true,
  isSelected = false,
  numberOfLines = 1,
  onPress,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected, disabled: !isActive }}
      onPress={onPress}
      disabled={!isActive}
      android_ripple={{ color: "rgba(255, 255, 255, 0.3)" }}
      style={({ pressed }) => [
        styles.button,
        isSelected && styles.buttonSelected,
        !isActive && styles.buttonInactive,
        pressed && Platform.OS !== "android" && styles.buttonPressed,
      ]}
    >
      <Text
        style={[styles.buttonText, !isActive && styles.buttonTextInactive]}
        numberOfLines={numberOfLines}
        adjustsFontSizeToFit
      >
        {title}
      </Text>
    </Pressable>
  );
}
