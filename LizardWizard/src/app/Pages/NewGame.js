import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import Heading from "../Components/Heading";
import Button from "../Components/Button";

const types = ["gecko", "salamander", "frog"]
const colors = ["red", "orange", "yellow", "green", "blue", "purple"]
const elements = ["fire", "water", "nature", "arcane", "shadow", "light"]
const saves = ["1", "2", "3"];
const initialMoney = 500;

export default function NewGame() {
  const navigation = useNavigation();
  const [name, setName] = useState("");
  const [petname, setPetname] = useState("");
  const [type, setType] = useState("");
  const [color, setColor] = useState("");
  const [element, setElement] = useState("");
  const [id, setId] = useState("");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Heading headerText="New Game" />
      <View style={styles.form}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          onChangeText={setName}
          style={styles.textInput}
          value={name}
          maxLength={15}
        />

        <Text style={styles.label}>Pet Name</Text>
        <TextInput
          onChangeText={setPetname}
          style={styles.textInput}
          value={petname}
          maxLength={15}
        />

        <Text style={styles.label}>Type</Text>
        <Text>Options: "gecko", "salamander", "frog"</Text>
        <TextInput
          onChangeText={setType}
          style={styles.textInput}
          value={type}
        />

        <Text style={styles.label}>Color</Text>
        <Text>Options: "red", "orange", "yellow", "green", "blue", "purple"</Text>
        <TextInput
          onChangeText={setColor}
          style={styles.textInput}
          value={color}
        />

        <Text style={styles.label}>Element</Text>
        <Text>Options: "fire", "water", "nature", "arcane", "shadow", "light"</Text>
        <TextInput
          onChangeText={setElement}
          style={styles.textInput}
          value={element}
        />

        <Text style={styles.label}>Save Spot</Text>
        <Text>Options: "1", "2", "3"</Text>
        <TextInput
          onChangeText={setId}
          style={styles.textInput}
          value={id}
        />

        <Button text="Start Game" onPress={() => startGame(name, petname, type.toLowerCase(), color.toLowerCase(), element.toLowerCase(), id, navigation)} />
      </View>
    </ScrollView>
  );
}

function startGame(name, petname, type, color, element, id, navigation) {
  if (!name || !petname || !type || !color || !element || !id) {
    alert("Please select an option for every field.");
    return;
  }
  if(validInputs(type, color, element, id)) {
    const save = toJson(name, petname, type, color, element, id);
    navigation.navigate("GameMenu", save);
  } else {
    alert("Invalid input. Please check your entries and try again.");
    return;
  }
}

function validInputs(type, color, element, id) {
  return types.includes(type) 
      && colors.includes(color) 
      && elements.includes(element) 
      && saves.includes(id);
}

function toJson(name, petname, type, color, element, id) {
  return {
    id: Number(id),
    username: name,
    money: String(initialMoney),
    pets: [
      {
        id: "1",
        petname,
        type,
        color,
        element,
      },
    ],
  };
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 32,
  },
  form: {
    alignSelf: "center",
    marginTop: 24,
    maxWidth: 480,
    paddingHorizontal: 20,
    width: "100%",
  },
  label: {
    color: "#222222",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: "#ffffff",
    borderColor: "#b5b5b5",
    borderRadius: 5,
    borderWidth: 1,
    fontSize: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
