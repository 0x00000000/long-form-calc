import { View, StyleSheet } from "react-native";
import { AppButton } from "./AppButton";
import { useTranslation } from "@/i18n";
import { BUTTON_GAP, TWO_LINE_ELEMENT_HEIGHT } from "@/constants/theme";

type Props = {
  onShowNextStep: () => void;
  onShowResult: () => void;
  onClearSolution: () => void;
  currentStep: number;
  lastStep: number;
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 10,
  },
  // Tall enough for a title on two lines (e.g. "Ergebnis anzeigen").
  box: {
    height: TWO_LINE_ELEMENT_HEIGHT,
    padding: 2,
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    gap: BUTTON_GAP,
    marginTop: BUTTON_GAP,
  },
  cell: {
    flex: 1,
  },
});

export function ControlsSolution({
  onShowNextStep,
  onShowResult,
  onClearSolution,
  currentStep,
  lastStep,
}: Props) {
  const t = useTranslation();

  return <View style={styles.container}>
    <View style={styles.row}>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={t("nextStep")} numberOfLines={2} isActive={currentStep < lastStep} onPress={onShowNextStep} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={t("showResult")} numberOfLines={2} isActive={currentStep < lastStep} onPress={onShowResult} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={t("clearSolution")} numberOfLines={2} isActive={lastStep !== 0} onPress={onClearSolution} />
      </View>
    </View>
  </View>;
}