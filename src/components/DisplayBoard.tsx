import { View, Text, StyleSheet } from "react-native";
import { BUTTON_COLOR, BUTTON_RADIUS, LARGE_ELEMENT_HEIGHT, COMPONENT_PADDING, PADDING_INNER_CONTENT } from "@/constants/theme";

type Props = {
  expression: string;
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: COMPONENT_PADDING,
  },

  box: {
    height: LARGE_ELEMENT_HEIGHT,
    borderWidth: 2,
    borderRadius: BUTTON_RADIUS,
    borderColor: BUTTON_COLOR,
    justifyContent: "center",
    paddingHorizontal: PADDING_INNER_CONTENT,
  },
  text: {
    fontFamily: "RobotoMono_400Regular",
    fontSize: 32,
    textAlign: "right",
  },
});

export function DisplayBoard({
  expression,
  isWide,
}: Props) {
  return (
  <View style={styles.container}>
    <View style={styles.box}>
      <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit>
        {expression}
      </Text>
    </View>
  </View>
  );
};