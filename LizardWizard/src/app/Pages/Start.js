import { Text, View, StyleSheet } from "react-native";
import Heading from "../Components/Heading";
import Button from "../Components/Button";

export default function Start() {
  return (
    <View style={styles.container}>
      <Heading headerText="Lizard Wizards"/>
      <View style={styles.buttonContainer}>
        <Button text="New Game" isActive={true}/>
        <Button text="Load Game" isActive={false}/>
        <Button text="Credits" isActive={true}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 500,
  },
  buttonContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 200,
  },
});