import { useState } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Controls } from  "../components/Controls";
import { Drawer } from "../components/Drawer";

import { Calculator } from "@/models/calculator";

// Controls and Drawer sit side by side only in landscape and from this width
// on (in dp, not pixels). In portrait, Drawer is always below Controls.
const WIDE_SCREEN_MIN_WIDTH = 600;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  wide: {
    flexDirection: "row",
  },
  narrow: {
    flexDirection: "column",
  },
  controlsWide: {
    flex: 1,
    maxWidth: 480,
  },
  drawer: {
    flex: 1,
  },
});

const calculator = new Calculator();

export default function Index() {
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operator, setOperator] = useState("");
  const [lines, setLines] = useState<string[]>([]);

  const [currentStep, setCurrentStep] = useState(0);
  const [lastStep, setLastStep] = useState(0);

  const { width, height } = useWindowDimensions();
  const isWide = width > height && width >= WIDE_SCREEN_MIN_WIDTH;

  const onOperatorChange = (text: string) => {
    setOperator(text);
    calculator.init(operand1, operand2, text);
    setLines(calculator.getLines());
    setCurrentStep(calculator.getProgressCurrentStep());
    setLastStep(calculator.getProgressLastStep());
  }

  const showNextStep = () => {
    if (! calculator.isLastStep()) {
      calculator.nextStep();
      setLines(calculator.getLines());
      setCurrentStep(calculator.getProgressCurrentStep());
      setLastStep(calculator.getProgressLastStep());
    }
  }

  const showResult = () => {
    if (! calculator.isLastStep()) {
      calculator.lastStep();
      setLines(calculator.getLines());
      setCurrentStep(calculator.getProgressCurrentStep());
      setLastStep(calculator.getProgressLastStep());
    }
  }

  return (
    <SafeAreaView style={[styles.container, isWide ? styles.wide : styles.narrow]}>
      <View style={isWide && styles.controlsWide}>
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
          currentStep={currentStep}
          lastStep={lastStep}
        />
      </View>

      <View style={styles.drawer}>
        <Drawer
          lines={lines}
          onPress={showNextStep}
        />
      </View>
    </SafeAreaView>
  );
}
