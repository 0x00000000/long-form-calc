import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Controls } from  "../components/Controls";
import { Drawer } from "../components/Drawer";

import { Calculator } from "@/models/calculator";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-start",
  },
});

const calculator = new Calculator();

export default function Index() {
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operator, setOperator] = useState("");
  const [lines, setLines] = useState<string[]>([]);

  const onOperatorChange = (text: string) => {
    setOperator(text);
    calculator.init(operand1, operand2, text);
    setLines(calculator.getLines());
  }

  const showNextStep = () => {
    if (! calculator.isLastStep()) {
      calculator.nextStep();
      setLines(calculator.getLines());
    }
  }

  const showResult = () => {
    if (! calculator.isLastStep()) {
      calculator.lastStep();
      setLines(calculator.getLines());
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Controls
        operand1={operand1}
        operand1Label="Operand 1"
        onOperand1Change={setOperand1}
        operand2={operand2}
        operand2Label="Operand 2"
        onOperand2Change={setOperand2}
        operator={operator}
        onOperatorChange={onOperatorChange}
        onShowNextStep={showNextStep}
        onShowResult={showResult}
      />

      <Drawer
        lines={lines}
        onPress={showNextStep}
      />
    </SafeAreaView>
  );
}
