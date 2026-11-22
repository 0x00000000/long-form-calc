import { View, ScrollView, Text, StyleSheet } from "react-native";
import { useFonts, RobotoMono_400Regular, RobotoMono_700Bold } from "@expo-google-fonts/roboto-mono";

type Props = {
    lines: string[];
    onPress: () => void;
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  wrapper: {
    width: "100%",
    height: "100%",
    padding: 10,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  mono: {
     fontFamily: "RobotoMono_400Regular",
     fontSize: 24,
  },
});

export function Drawer({
    lines,
    onPress,
}: Props) {
  const [loaded, error] = useFonts({ RobotoMono_400Regular, RobotoMono_700Bold });

return <ScrollView style={styles.container}>
    <View style={styles.wrapper}>
      {lines.map((line, index) => (
        <Text key={index} style={styles.mono}>{line}</Text>
      ))}
    </View>
  </ScrollView>;
}
