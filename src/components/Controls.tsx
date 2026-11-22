import { View, ScrollView, Text, TextInput, Button, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {
    operand1Label: string;
    operand1: string;
    onOperand1Change: (value: string) => void;
    operand2Label: string;
    operand2: string;
    onOperand2Change: (value: string) => void;
    operator: string;
    onOperatorChange: (value: string) => void;
    calculateTitle: string;
    onCalculate: () => void;
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 10,
  },
  mono: {
     fontFamily: "RobotoMono_400Regular",
     fontSize: 24,
  },
  box: {
    padding: 2,
  },
  input: {
    borderWidth: 1,
    borderRadius: 3,
  },
});

export function Controls({
    operand1Label,
    operand1,
    onOperand1Change,
    operand2Label,
    operand2,
    onOperand2Change,
    operator,
    onOperatorChange,
    calculateTitle,
    onCalculate,
}: Props) {
  return <View style={styles.container}>
        <View style={styles.box}>
          <Text style={styles.mono} className={styles.text}>{operand1Label}</Text>
        </View>
        <View style={styles.box}>
          <TextInput style={[styles.mono, styles.input]} value={operand1} onChangeText={onOperand1Change}></TextInput>
        </View>
        <View style={styles.box}>
          <Text style={styles.mono}>{operand2Label}</Text>
        </View>
        <View style={styles.box}>
          <TextInput style={[styles.mono, styles.input]} value={operand2} onChangeText={onOperand2Change}></TextInput>
        </View>
        <View style={styles.box}>
          <Button title="+" onPress={() => onOperatorChange("+")}></Button>
        </View>
        <View style={styles.box}>
          <Button title={calculateTitle} onPress={onCalculate}></Button>
        </View>
    </View>;
}
