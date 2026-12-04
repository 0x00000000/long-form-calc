import { View, Text, StyleSheet } from "react-native";
import { BUTTON_COLOR, BUTTON_RADIUS, ELEMENT_HEIGHT } from "@/constants/theme";

type Props = {
  operand1: string;
  operand2: string;
  operator: string;
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 12,
  },

  box: {
    height: ELEMENT_HEIGHT,
    borderWidth: 2,
    borderRadius: BUTTON_RADIUS,
    borderColor: BUTTON_COLOR,
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  text: {
    fontFamily: "RobotoMono_400Regular",
    fontSize: 20,
    textAlign: "right",
  },
});

export function DisplayBoard({
  operand1,
  operand2,
  operator,
}: Props) {
  return (
  <View style={styles.container}>
    <View style={styles.box}>
      <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit>
        {operand1} {operator} {operand2}
      </Text>
    </View>
  </View>
  );
};