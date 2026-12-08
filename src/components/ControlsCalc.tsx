import { View, StyleSheet } from "react-native";
import { AppButton } from "./AppButton";
import { AppButtonEmpty } from "./AppButtonEmpty";
import { useTranslation } from "@/i18n";
import { BUTTON_GAP, BUTTON_GAP_LARGE, MIN_BUTTON_HEIGHT, COMPONENT_PADDING } from "@/constants/theme";
import { getExpandedExpression, splitExpression } from "@/models/expression";

type Props = {
  expression: string;
  expressionDefault: string;
  onExpressionChange: (value: string) => void;
  onCalculate: (operand1: string, operand2: string, operator: string) => void;
  operatorsList: string[];
  isWide: boolean;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    padding: COMPONENT_PADDING,
  },
  box: {
    justifyContent: "center",
  },
  // Grows to fill the keyboard's height, but never below MIN_BUTTON_HEIGHT.
  row: {
    flex: 1,
    minHeight: MIN_BUTTON_HEIGHT,
    flexDirection: "row",
    gap: BUTTON_GAP,
    marginTop: BUTTON_GAP,
  },
  rowLargeGap: {
    gap: BUTTON_GAP_LARGE,
    marginTop: BUTTON_GAP_LARGE,
  },
  firstRow: {
    marginTop: 0,
  },
  cell: {
    flex: 1,
  },
  doubleCell: {
    flex: 2,
  },
  tripleCell: {
    flex: 3,
  },
});

export function ControlsCalc({
  expression,
  expressionDefault,
  onExpressionChange,
  onCalculate,
  operatorsList,
  isWide,
}: Props) {
  const t = useTranslation();

  const addDigit = (
    onExpressionChange: (text: string) => void,
    expression: string,
    digit: string
  ): void => {
    onExpressionChange(getExpandedExpression(expression, digit));
  };

  const calculate = (expression: string) => {
    const arr: string[] = splitExpression(expression);
    onCalculate(arr[0], arr[2], arr[1]);
  };

  return <View style={styles.container}>
    <View style={[styles.row, ! isWide && styles.rowLargeGap, styles.firstRow]}>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="AC" onPress={() => onExpressionChange(expressionDefault)} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="<-" onPress={() => onExpressionChange(expression.slice(0, -1))} />
      </View>
      <View style={[styles.box, styles.doubleCell]}>
        <AppButton title={t("showSolution")} numberOfLines={2} onPress={() => calculate(expression)} />
      </View>
    </View>
    <View style={[styles.row, ! isWide && styles.rowLargeGap]}>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="7" onPress={() => addDigit(onExpressionChange, expression, "7")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="8" onPress={() => addDigit(onExpressionChange, expression, "8")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="9" onPress={() => addDigit(onExpressionChange, expression, "9")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={operatorsList[0]} onPress={() => addDigit(onExpressionChange, expression, operatorsList[0])} />
      </View>
    </View>
    <View style={[styles.row, ! isWide && styles.rowLargeGap]}>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="4" onPress={() => addDigit(onExpressionChange, expression, "4")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="5" onPress={() => addDigit(onExpressionChange, expression, "5")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="6" onPress={() => addDigit(onExpressionChange, expression, "6")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={operatorsList[1]} onPress={() => addDigit(onExpressionChange, expression, operatorsList[1])} />
      </View>
    </View>
    <View style={[styles.row, ! isWide && styles.rowLargeGap]}>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="1" onPress={() => addDigit(onExpressionChange, expression, "1")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="2" onPress={() => addDigit(onExpressionChange, expression, "2")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="3" onPress={() => addDigit(onExpressionChange, expression, "3")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={operatorsList[2]} onPress={() => addDigit(onExpressionChange, expression, operatorsList[2])} />
      </View>
    </View>
    <View style={[styles.row, ! isWide && styles.rowLargeGap]}>
      <View style={[styles.box, styles.cell]}>
        <AppButtonEmpty />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title="0" onPress={() => addDigit(onExpressionChange, expression, "0")} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButtonEmpty />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={operatorsList[3]} onPress={() => addDigit(onExpressionChange, expression, operatorsList[3])} />
      </View>
    </View>
  </View>;
}
