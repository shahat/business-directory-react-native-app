import { Stack } from "expo-router";
import { useFonts } from "react-native";

export default function RootLayout() {
  const [loadedFonts] = useFonts({
    "monst-reg": require("../assets/fonts/Montserrate-Regular.ttf"),
    "monst-semiBold": require("../assets/fonts/Montserrate-Semi-bold.ttf"),
    "monst-bold": require("../assets/fonts/Montserrate-bold.ttf"),
    "monst-extraBold": require("../assets/fonts/Montserrate-ExtraBold.ttf"),
  });
  return <Stack />;
}
