import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { NavigationBar } from "expo-navigation-bar";
import { useFonts, RobotoMono_400Regular } from "@expo-google-fonts/roboto-mono";

import { useTranslation } from "@/i18n";

export default function RootLayout() {
  useFonts({ RobotoMono_400Regular });
  const t = useTranslation();

  return <>
    <StatusBar style="dark" />
    <NavigationBar style="dark" />
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: t("appTitle"), headerShown: false }}
      />
    </Stack>
  </>
}
