import { View, Text, StyleSheet } from "react-native";
import { BUTTON_COLOR, BUTTON_RADIUS, ELEMENT_HEIGHT, COMPONENT_PADDING } from "@/constants/theme";
import { useTranslation } from "@/i18n";

type Props = {
  currentStep: number;
  lastStep: number;
};

const styles = StyleSheet.create({
  container: {
    padding: COMPONENT_PADDING,
  },
  box: {
    height: ELEMENT_HEIGHT,
    borderWidth: 1,
    borderRadius: BUTTON_RADIUS,
    borderColor: BUTTON_COLOR,
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  text: {
    fontFamily: "RobotoMono_400Regular",
    fontSize: 20,
    textAlign: "center",
  },
});

export function ProgressBar({ currentStep, lastStep }: Props) {
  const t = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit>
          {t("steps")} {currentStep} / {lastStep}
        </Text>
      </View>
    </View>
  );
}
