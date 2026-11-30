import { useState } from "react";
import { Keyboard, StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Controls } from  "@/components/Controls";
import { Drawer } from "@/components/Drawer";

import { Calculator } from "@/models/calculator";
import { useIsHydrated } from "@/hooks/useIsHydrated";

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
  // Insets the Drawer border to line up with the Controls elements, which sit
  // 12 from the edge (10 container padding + 2 box padding). The side facing
  // Controls needs none: the Controls padding already makes that gap.
  drawer: {
    flex: 1,
  },
  drawerWide: {
    paddingVertical: 12,
    paddingRight: 12,
  },
  drawerNarrow: {
    paddingHorizontal: 12,
    paddingBottom: 12,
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

  // The server doesn't know the window size, so the first web render uses the
  // narrow layout to match the server HTML and switches once hydrated.
  const isHydrated = useIsHydrated();
  const { width, height } = useWindowDimensions();
  const isWide = isHydrated && width > height && width >= WIDE_SCREEN_MIN_WIDTH;

  const reinitCalculation = (operand1: string, operand2: string, text: string): void => {
    calculator.init(operand1, operand2, text);
    setLines(calculator.getLines());
    setCurrentStep(calculator.getProgressCurrentStep());
    setLastStep(calculator.getProgressLastStep());
  }

  const onOperand1Change = (text: string): void => {
    setOperand1(text);
    reinitCalculation(text, operand2, operator);
  }

  const onOperand2Change = (text: string): void => {
    setOperand2(text);
    reinitCalculation(operand1, text, operator);
  }

  const onOperatorChange = (text: string): void => {
    Keyboard.dismiss(); // takes the focus away from the inputs, which closes the keyboard
    setOperator(text);
    reinitCalculation(operand1, operand2, text);
  }

  const showNextStep = (): void => {
    Keyboard.dismiss();
    if (! calculator.isLastStep()) {
      calculator.nextStep();
      setLines(calculator.getLines());
      setCurrentStep(calculator.getProgressCurrentStep());
      setLastStep(calculator.getProgressLastStep());
    }
  }

  const showResult = (): void => {
    Keyboard.dismiss();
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
          onOperand1Change={onOperand1Change}
          operand2={operand2}
          operand2Label="Operand 2"
          onOperand2Change={onOperand2Change}
          operator={operator}
          operatorsList={calculator.getOperatorsList()}
          onOperatorChange={onOperatorChange}
          onShowNextStep={showNextStep}
          onShowResult={showResult}
          currentStep={currentStep}
          lastStep={lastStep}
        />
      </View>

      <View style={[styles.drawer, isWide ? styles.drawerWide : styles.drawerNarrow]}>
        <Drawer
          lines={lines}
          onPress={showNextStep}
        />
      </View>
    </SafeAreaView>
  );
}
