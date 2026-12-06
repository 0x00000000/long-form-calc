import { View, ScrollView, Pressable, Text, StyleSheet } from "react-native";
import { BUTTON_COLOR, BUTTON_RADIUS, COMPONENT_PADDING, PADDING_INNER_CONTENT } from "@/constants/theme";

type Props = {
  lines: string[];
  onPress: () => void;
  isWide: boolean;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: COMPONENT_PADDING,
  },
  box: {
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
    padding: PADDING_INNER_CONTENT,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  fill: {
    flexGrow: 1,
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
  isWide,
}: Props) {
  // flexGrow lets the Pressable fill the whole box, so a tap anywhere in it,
  // not only on the lines, calls onPress. A scroll gesture cancels the press.
  return <View style={styles.container}>
    <ScrollView style={styles.box} contentContainerStyle={styles.fill}>
      <ScrollView horizontal style={styles.fill} contentContainerStyle={styles.fill}>
        <Pressable style={[styles.wrapper, styles.fill]} onPress={onPress}>
          {lines.map((line, index) => (
            <Text key={index} style={styles.mono} numberOfLines={1}>
              {line.replaceAll(" ", "\u00A0")}
            </Text>
          ))}
        </Pressable>
      </ScrollView>
    </ScrollView>
  </View>;
}
