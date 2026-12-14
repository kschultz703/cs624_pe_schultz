import { View, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Heading from "../Components/Heading";
import Button from "../Components/Button";
import save1 from "../SavedGameFiles/save1";
import save2 from "../SavedGameFiles/save2";
import save3 from "../SavedGameFiles/save3";

const removeIcon = require("../../../assets/images/remove.png");

export default function LoadGame() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Heading headerText="Load Game"/>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonRow}>
          <Button text="Game #1" onPress={() => load(save1, navigation)}/>
          <Button image={removeIcon} onPress={() => remove(save1)} buttonWidth={40}/>
        </View>
        <View style={styles.buttonRow}>
          <Button text="Game #2" onPress={() => load(save2, navigation)}/>
          <Button image={removeIcon} onPress={() => remove(save2)} buttonWidth={40}/>
        </View>
        <View style={styles.buttonRow}>
          <Button text="Game #3" onPress={() => load(save3, navigation)} isActive={true}/>
          <Button image={removeIcon} onPress={() => remove(save3)} buttonWidth={40}/>
        </View>
      </View>
    </View>
  );
}

function load(save, navigation) {
  let gameData;
  try {
    const id = save.id
    const username = save.username
    const money = save.money
    const pets = save.pets
    gameData = { id, username, money, pets };
  } catch (error) {
    console.log(error)
    alert("There is an issue with this save file. Please try a different file or create a new game.");
    return;
  }
  navigation.navigate("GameMenu", gameData);
};

function remove(save){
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
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  }
});