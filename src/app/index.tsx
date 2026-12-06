import { useRef, useState } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ControlsCalc } from "@/components/ControlsCalc";
import { DisplayBoard } from "@/components/DisplayBoard";
import { ControlsSolution } from "@/components/ControlsSolution";
import { ProgressBar } from "@/components/ProgressBar";
import { Drawer } from "@/components/Drawer";

import { CalcMethod } from "@/models/calcMethod";
import { OPERATORS, createCalcMethod } from "@/models/createCalcMethod";
import { useIsHydrated } from "@/hooks/useIsHydrated";

// Controls and Drawer sit side by side only in landscape and from this width
// on (in dp, not pixels). In portrait, Drawer is always below Controls.
const WIDE_SCREEN_MIN_WIDTH = 600;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  // Holds the controls column and the Drawer column (Drawer and ProgressBar).
  content: {
    flex: 1,
  },
  wide: {
    flexDirection: "row",
  },
  narrow: {
    flexDirection: "column",
  },
  // While the keyboard (ControlsCalc) is shown, the controls column fills the
  // rest of the screen so the keyboard can stretch to the bottom.
  controls: {
    flex: 1,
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
  // Under the Drawer, in the same column, so it takes the Drawer's insets.
  progressBar: {
    marginTop: 12,
  },
});

export default function Index() {
  const [expression, setExpression] = useState("");
  const [lines, setLines] = useState<string[]>([]);

  const [currentStep, setCurrentStep] = useState(0);
  const [lastStep, setLastStep] = useState(0);

  // The server doesn't know the window size, so the first web render uses the
  // narrow layout to match the server HTML and switches once hydrated.
  const isHydrated = useIsHydrated();
  const { width, height } = useWindowDimensions();
  const isWide = isHydrated && width > height && width >= WIDE_SCREEN_MIN_WIDTH;

  const [showControlsCalc, setShowControlsCalc] = useState(true);
  const [showDrawer, setShowDrawer] = useState(isWide);

  // The current calculation. It changes itself on nextStep() and lastStep(),
  // which React can't see, so it lives in a ref and show() copies what the
  // screen needs into state. Don't read it during render: the React Compiler
  // may reuse an old result while the object stays the same.
  const calcMethodRef = useRef<CalcMethod>(createCalcMethod("", []));

  const show = (): void => {
    setLines(calcMethodRef.current.getLines());
    setCurrentStep(calcMethodRef.current.getProgressCurrentStep());
    setLastStep(calcMethodRef.current.getProgressLastStep());
  };

  const reinitCalculation = (operand1: string, operand2: string, operator: string): void => {
    calcMethodRef.current = createCalcMethod(operator, [operand1, operand2]);
    show();
  };

  const showNextStep = (): void => {
    calcMethodRef.current.nextStep();
    show();
  };

  const showResult = (): void => {
    calcMethodRef.current.lastStep();
    show();
  };

  const showSolution = (operand1: string, operand2: string, operator: string): void => {
    reinitCalculation(operand1, operand2, operator);
    const thereIsSolution: boolean = calcMethodRef.current.getProgressLastStep() !== 0;
    showDrawerAndControls(thereIsSolution);
  };

  const clearSolution = (): void => {
    reinitCalculation("", "", "");
    showDrawerAndControls(false);
  };

  const showDrawerAndControls = (showDrawer: boolean): void => {
    if (! isWide) {
      setShowDrawer(showDrawer);
      setShowControlsCalc(!showDrawer);
    } else {
      setShowDrawer(true);
      setShowControlsCalc(true);
    }
  };

  // When the screen rotates (or the web page hydrates), isWide changes, so
  // pick again what to show. This runs during render, as React recommends for
  // state that follows a changed value, instead of in an effect. It reads
  // lastStep (state), not calcMethodRef, which must not be read in render.
  const [prevIsWide, setPrevIsWide] = useState(isWide);
  if (prevIsWide !== isWide) {
    setPrevIsWide(isWide);
    showDrawerAndControls(lastStep !== 0);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.content, isWide ? styles.wide : styles.narrow]}>
        <View style={[showControlsCalc && styles.controls, isWide && styles.controlsWide]}>
          <DisplayBoard
            expression={expression}
          />

          <ControlsSolution
            onShowNextStep={showNextStep}
            onShowResult={showResult}
            onClearSolution={clearSolution}
            currentStep={currentStep}
            lastStep={lastStep}
          />

          {showControlsCalc && (
            <ControlsCalc
              expression={expression}
              onExpressionChange={setExpression}
              onCalculate={showSolution}
              operatorsList={OPERATORS}
            />
          )}
        </View>

        {showDrawer && (
          <View style={[styles.drawer, isWide ? styles.drawerWide : styles.drawerNarrow]}>
            <Drawer
              lines={lines}
              onPress={showNextStep}
            />

            {lastStep !== 0 && (
              <View style={styles.progressBar}>
                <ProgressBar
                  currentStep={currentStep}
                  lastStep={lastStep}
                />
              </View>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
