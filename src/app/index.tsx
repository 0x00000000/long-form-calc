import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Controls } from  "../components/Controls";
import { Drawer } from "../components/Drawer";

import Calculator from "@/models/calculator";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-start",
  },
});

export default function Index() {
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operator, setOperator] = useState("");
  const [lines, setLines] = useState<string[]>([]);

  const calculate = () => {
    console.log("calculate");
    const calculator = new Calculator(operand1, operand2, operator);
    setLines(calculator.getLines());
  }

  const nextStep = () => {
    console.log("nextStep");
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
        onOperatorChange={setOperator}
        calculateTitle="Calculate"
        onCalculate={calculate}
      />

      <Drawer
        lines={lines}
        onPress={nextStep}
      />
    </SafeAreaView>
  );
}
