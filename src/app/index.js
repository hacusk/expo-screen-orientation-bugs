import { useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [isLandscape, setIsLandscape] = useState(false);

  return (
    <>
      <Stack.Screen options={{ headerShown: !isLandscape,orientation: isLandscape ? "landscape" : "portrait" }} />
      <View style={styles.container}>
        <Text>isLandscape: {String(isLandscape)}</Text>
        <Button
          title="Toggle Landscape"
          onPress={() => setIsLandscape((prev) => !prev)}
        />
        <StatusBar style="auto" />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
