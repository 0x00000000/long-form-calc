import { View, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  button: {
    flex: 1,
    paddingHorizontal: 8,
    overflow: "hidden",
  },
});

export function AppButtonEmpty() {
  return (
    <View style={styles.button}>
    </View>
  );
}
