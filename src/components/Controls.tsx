import { View, Text, TextInput, StyleSheet } from "react-native";
import { ControlButton, BUTTON_COLOR, BUTTON_RADIUS } from "./ControlButton";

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
    currentStep: number;
    lastStep: number;
};

// Two 7-digit factors give at most a 14-digit product, which stays below
// Number.MAX_SAFE_INTEGER (about 9 * 10^15), so every result is exact.
const MAX_OPERAND_LENGTH = 7;

// inputMode="numeric" only picks the on-screen keyboard. A physical keyboard
// or a paste can still enter any text, so keep the digits only.
function digitsOnly(text: string): string {
  return text.replace(/\D/g, "");
}

// Height of every element, including the box padding around it.
const ELEMENT_HEIGHT = 48;

// Space added between buttons, horizontally and between rows.
const BUTTON_GAP = 8;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 10,
  },
  mono: {
     fontFamily: "RobotoMono_400Regular",
     fontSize: 20,
  },
  box: {
    height: ELEMENT_HEIGHT,
    padding: 2,
    justifyContent: "center",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 3,
    paddingVertical: 0,
    paddingHorizontal: 4,
    textAlignVertical: "center",
    backgroundColor: "white",
    // Explicit, so the text stays dark on white when the phone uses dark mode.
    color: "black",
  },
  // Extra space between the buttons, on top of the box padding: 12 between
  // neighbors and above each row. The outer edges stay where they were, so
  // Drawer still lines up with Controls.
  row: {
    flexDirection: "row",
    gap: BUTTON_GAP,
    marginTop: BUTTON_GAP,
  },
  cell: {
    flex: 1,
  },
  // Same shape as ControlButton, but only outlined. No background color, so the
  // app background shows through.
  progress: {
    flex: 1,
    borderWidth: 1,
    borderRadius: BUTTON_RADIUS,
    borderColor: BUTTON_COLOR,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  progressText: {
    textAlign: "center",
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
    currentStep,
    lastStep,

}: Props) {
  return <View style={styles.container}>
        <View style={styles.box}>
          <Text style={styles.mono}>{operand1Label}</Text>
        </View>
        <View style={styles.box}>
          <TextInput
            style={[styles.mono, styles.input]}
            value={operand1}
            onChangeText={(text) => onOperand1Change(digitsOnly(text))}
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
            onChangeText={(text) => onOperand2Change(digitsOnly(text))}
            inputMode="numeric"
            maxLength={MAX_OPERAND_LENGTH}
          />
        </View>
        <View style={styles.row}>
          <View style={[styles.box, styles.cell]}>
            <ControlButton title="+" isActive={true} isSelected={operator === "+"} onPress={() => onOperatorChange("+")} />
          </View>
          <View style={[styles.box, styles.cell]}>
            <ControlButton title="-" isActive={true} isSelected={operator === "-"} onPress={() => onOperatorChange("-")} />
          </View>
          <View style={[styles.box, styles.cell]}>
            <ControlButton title="*" isActive={true} isSelected={operator === "*"} onPress={() => onOperatorChange("*")} />
          </View>
          <View style={[styles.box, styles.cell]}>
            <ControlButton title="/" isActive={true} isSelected={operator === "/"} onPress={() => onOperatorChange("/")} />
          </View>
        </View>
        <View style={styles.row}>
          <View style={[styles.box, styles.cell]}>
            <ControlButton title="Next step" isActive={currentStep < lastStep} onPress={onShowNextStep} />
          </View>
          <View style={[styles.box, styles.cell]}>
            <ControlButton title="Show result" isActive={currentStep < lastStep} onPress={onShowResult} />
          </View>
          <View style={[styles.box, styles.cell]}>
            <View style={styles.progress}>
              <Text style={[styles.mono, styles.progressText]} numberOfLines={1} adjustsFontSizeToFit>
                {currentStep} / {lastStep}
              </Text>
            </View>
          </View>
        </View>
    </View>;
}
