import { Stack } from "expo-router";
<<<<<<< HEAD
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "purple" }}>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
=======

export default function RootLayout() {
  return <Stack />;
>>>>>>> 5b8903947035e1820927f823537472cc0a640bd8
}
