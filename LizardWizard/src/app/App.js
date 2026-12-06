import { Text, View, StyleSheet } from "react-native";
import ElementSelect from "./ElementSelect"
import Start from "./Start"

export default function App() {
  return (
    <Start/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});