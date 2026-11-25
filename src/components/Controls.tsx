import { View, Text, TextInput, Button, StyleSheet } from "react-native";

type Props = {
    operand1Label: string;
    operand1: string;
    onOperand1Change: (value: string) => void;
    operand2Label: string;
    operand2: string;
    onOperand2Change: (value: string) => void;
    operator: string;
    onOperatorChange: (value: string) => void;
    onShowNextStep: () => void;
    onShowResult: () => void;
};

// Two 7-digit factors give at most a 14-digit product, which stays below
// Number.MAX_SAFE_INTEGER (about 9 * 10^15), so every result is exact.
const MAX_OPERAND_LENGTH = 7;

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
  row: {
    flexDirection: "row",
  },
  button: {
    flex: 1,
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
    onShowNextStep,
    onShowResult,
}: Props) {
  return <View style={styles.container}>
        <View style={styles.box}>
          <Text style={styles.mono}>{operand1Label}</Text>
        </View>
        <View style={styles.box}>
          <TextInput
            style={[styles.mono, styles.input]}
            value={operand1}
            onChangeText={onOperand1Change}
            inputMode="numeric"
            maxLength={MAX_OPERAND_LENGTH}
          />
        </View>
        <View style={styles.box}>
          <Text style={styles.mono}>{operand2Label}</Text>
        </View>
        <View style={styles.box}>
          <TextInput
            style={[styles.mono, styles.input]}
            value={operand2}
            onChangeText={onOperand2Change}
            inputMode="numeric"
            maxLength={MAX_OPERAND_LENGTH}
          />
        </View>
        <View style={styles.row}>
          <View style={[styles.box, styles.button]}>
            <Button title="+" onPress={() => onOperatorChange("+")}></Button>
          </View>
          <View style={[styles.box, styles.button]}>
            <Button title="-" onPress={() => onOperatorChange("-")}></Button>
          </View>
          <View style={[styles.box, styles.button]}>
            <Button title="*" onPress={() => onOperatorChange("*")}></Button>
          </View>
        </View>
        <View style={styles.row}>
          <View style={[styles.box, styles.button]}>
            <Button title="Show next step" onPress={() => onShowNextStep()}></Button>
          </View>
          <View style={[styles.box, styles.button]}>
            <Button title="Show result" onPress={() => onShowResult()}></Button>
          </View>
        </View>
    </View>;
}
