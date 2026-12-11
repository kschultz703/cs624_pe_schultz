import { View, StyleSheet } from "react-native";
import Heading from "../Components/Heading";
import Button from "../Components/Button";
import save1 from "../SavedGameFiles/save1";
import save2 from "../SavedGameFiles/save2";

export default function LoadGame(navigation) {
  return (
    <View style={styles.container}>
      <Heading headerText="Load Game"/>
      <View style={styles.buttonContainer}>
        <Button text="Game #1" onPress={() => load(save1)} isActive={true}/>
        <Button text="Game #2" onPress={() => load(save1)} isActive={true}/>
        <Button text="Game #3" onPress={() => load(save1)} isActive={true}/>
      </View>
    </View>
  );
}

function load(save) {
  console.log(save)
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