import { Text, View, StyleSheet } from "react-native";
import ElementSelect from "./ElementSelect"
import StartMenu from "./Pages/StartMenu"

export default function App() {
  return (
    <StartMenu/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});