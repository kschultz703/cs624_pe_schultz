import { View, StyleSheet } from "react-native";
import { useState } from 'react';
import { useNavigation } from "@react-navigation/native";
import Heading from "../Components/Heading";
import Button from "../Components/Button";
import save1 from "../SavedGameFiles/save1";
import save2 from "../SavedGameFiles/save2";
import save3 from "../SavedGameFiles/save3";

const removeIcon = require("../../../assets/images/remove.png");

export default function LoadGame() {
  const navigation = useNavigation();
  const [save1enabled, setSave1enabled] = useState(save1.id > 0);
  const [save2enabled, setSave2enabled] = useState(save2.id > 0);
  const [save3enabled, setSave3enabled] = useState(save3.id > 0);

  return (
    <View style={styles.container}>
      <Heading headerText="Load Game"/>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonRow}>
          <Button text="Game #1" onPress={() => load(save1, navigation)} isActive={save1enabled}/>
          <Button image={removeIcon} onPress={() => setSave1enabled(false)} buttonWidth={40}/>
        </View>
        <View style={styles.buttonRow}>
          <Button text="Game #2" onPress={() => load(save2, navigation)} isActive={save2enabled}/>
          <Button image={removeIcon} onPress={() => setSave2enabled(false)} buttonWidth={40}/>
        </View>
        <View style={styles.buttonRow}>
          <Button text="Game #3" onPress={() => load(save3, navigation)} isActive={save3enabled}/>
          <Button image={removeIcon} onPress={() => setSave3enabled(false)} buttonWidth={40}/>
        </View>
      </View>
    </View>
  );
}

function load(save, navigation) {
  if(save.id > 0) {
    navigation.navigate("GameMenu", save);
  }
};

function remove(save){
  if(save.id == 1) {
    setSave1enabled(false)
  }
  else if(save.id == 2) {
    setSave2enabled(false)
  }
  else if(save.id == 3) {
    setSave3enabled(false)
  }
  else {
    return;
  }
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