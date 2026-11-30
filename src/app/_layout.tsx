import { Stack } from "expo-router";
import { useFonts, RobotoMono_400Regular } from "@expo-google-fonts/roboto-mono";

export default function RootLayout() {
  useFonts({ RobotoMono_400Regular });

  return <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Long form calculator", headerShown: false }}
      />
    </Stack>
}
