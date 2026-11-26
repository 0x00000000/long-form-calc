import { Text, Pressable, StyleSheet, Platform } from "react-native";

type Props = {
  title: string;
  isActive: boolean;
  onPress: () => void;
};

export const BUTTON_COLOR = "#37474F";
export const BUTTON_RADIUS = 12;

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

export function ControlButton({ title, isActive, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={!isActive}
      android_ripple={{ color: "rgba(255, 255, 255, 0.3)" }}
      style={({ pressed }) => [
        styles.button,
        !isActive && styles.buttonInactive,
        pressed && Platform.OS !== "android" && styles.buttonPressed,
      ]}
    >
      <Text
        style={[styles.buttonText, !isActive && styles.buttonTextInactive]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {title}
      </Text>
    </Pressable>
  );
}
