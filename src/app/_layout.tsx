import { Stack } from "expo-router";
import { useFonts, RobotoMono_400Regular } from "@expo-google-fonts/roboto-mono";

import { useTranslation } from "@/i18n";

export default function RootLayout() {
  useFonts({ RobotoMono_400Regular });
  const t = useTranslation();

  return <Stack>
    <Stack.Screen
      name="index"
      options={{ title: t("appTitle"), headerShown: false }}
    />
  </Stack>
}
