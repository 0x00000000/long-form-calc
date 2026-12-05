import { View, StyleSheet } from "react-native";
import { AppButton } from "./AppButton";
import { useTranslation } from "@/i18n";
import { BUTTON_GAP, ELEMENT_HEIGHT } from "@/constants/theme";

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
  box: {
    height: ELEMENT_HEIGHT,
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
        <AppButton title={t("nextStep")} isActive={currentStep < lastStep} onPress={onShowNextStep} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={t("showResult")} isActive={currentStep < lastStep} onPress={onShowResult} />
      </View>
      <View style={[styles.box, styles.cell]}>
        <AppButton title={t("clearSolution")} isActive={lastStep !== 0} onPress={onClearSolution} />
      </View>
    </View>
  </View>;
}