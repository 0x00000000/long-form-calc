import { useRef, useState } from "react";
import { Keyboard, StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Controls } from  "@/components/Controls";
import { DisplayBoard } from "@/components/DisplayBoard";
import { ControlsSteps } from "@/components/ControlsSteps";
import { ProgressBar } from "@/components/ProgressBar";
import { Drawer } from "@/components/Drawer";

import { CalcMethod } from "@/models/calcMethod";
import { OPERATORS, createCalcMethod } from "@/models/createCalcMethod";
import { useIsHydrated } from "@/hooks/useIsHydrated";
import { useTranslation } from "@/i18n";

// Controls and Drawer sit side by side only in landscape and from this width
// on (in dp, not pixels). In portrait, Drawer is always below Controls.
const WIDE_SCREEN_MIN_WIDTH = 600;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  // Holds Controls and Drawer, above the ProgressBar.
  content: {
    flex: 1,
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
  // Same side insets as the Drawer. The Drawer's bottom padding already
  // makes the gap above.
  progressBar: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
});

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

  const t = useTranslation();

  // The current calculation. It changes itself on nextStep() and lastStep(),
  // which React can't see, so it lives in a ref and show() copies what the
  // screen needs into state. Don't read it during render: the React Compiler
  // may reuse an old result while the object stays the same.
  const calcMethodRef = useRef<CalcMethod>(createCalcMethod("", []));

  const show = (): void => {
    setLines(calcMethodRef.current.getLines());
    setCurrentStep(calcMethodRef.current.getProgressCurrentStep());
    setLastStep(calcMethodRef.current.getProgressLastStep());
  }

  const reinitCalculation = (operand1: string, operand2: string, operator: string): void => {
    calcMethodRef.current = createCalcMethod(operator, [operand1, operand2]);
    show();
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

  // nextStep() stops at the last step, and lastStep() can be called again, so
  // neither needs an isLastStep() check.
  const showNextStep = (): void => {
    Keyboard.dismiss();
    calcMethodRef.current.nextStep();
    show();
  }

  const showResult = (): void => {
    Keyboard.dismiss();
    calcMethodRef.current.lastStep();
    show();
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.content, isWide ? styles.wide : styles.narrow]}>
        <View style={isWide && styles.controlsWide}>
          <DisplayBoard
            operand1={operand1}
            operand2={operand2}
            operator={operator}
          />

          <ControlsSteps
            onShowNextStep={showNextStep}
            onShowResult={showResult}
            currentStep={currentStep}
            lastStep={lastStep}
          />
          <Controls
            operand1={operand1}
            operand1Label={t("operand1")}
            onOperand1Change={onOperand1Change}
            operand2={operand2}
            operand2Label={t("operand2")}
            onOperand2Change={onOperand2Change}
            operator={operator}
            operatorsList={OPERATORS}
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
      </View>

      <View style={styles.progressBar}>
        <ProgressBar
          currentStep={currentStep}
          lastStep={lastStep}
        />
      </View>
    </SafeAreaView>
  );
}
