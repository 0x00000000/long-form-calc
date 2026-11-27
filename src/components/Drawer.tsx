import { View, ScrollView, Text, StyleSheet } from "react-native";
import { useFonts, RobotoMono_400Regular, RobotoMono_700Bold } from "@expo-google-fonts/roboto-mono";
import { BUTTON_COLOR, BUTTON_RADIUS } from "./ControlButton";

type Props = {
    lines: string[];
    onPress: () => void;
};

const styles = StyleSheet.create({
  // Outlined like the progress box in Controls.
  container: {
    flex: 1,
    width: "100%",
    borderWidth: 1,
    borderRadius: BUTTON_RADIUS,
    borderColor: BUTTON_COLOR,
    backgroundColor: "white",
  },
  // No fixed width, so the content is as wide as its longest line and the
  // horizontal ScrollView can scroll it instead of wrapping lines.
  wrapper: {
    padding: 18,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  mono: {
     fontFamily: "RobotoMono_400Regular",
     fontSize: 20,
  },
});

// React Native's ScrollView scrolls in one direction only, so a vertical one
// wraps a horizontal one to scroll the lines both ways.

export function Drawer({
    lines,
    onPress,
}: Props) {
  useFonts({ RobotoMono_400Regular, RobotoMono_700Bold });

  return <ScrollView style={styles.container}>
    <ScrollView horizontal>
      <View style={styles.wrapper}>
        {lines.map((line, index) => (
          <Text key={index} style={styles.mono} numberOfLines={1}>
            {line.replaceAll(" ", "\u00A0")}
          </Text>
        ))}
      </View>
    </ScrollView>
  </ScrollView>;
}
