import { Text, View, StyleSheet } from "react-native";
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewGame from "./NewGame";
import LoadGame from "./LoadGame";
import Credits from "./Credits";
import Heading from "../Components/Heading";
import Button from "../Components/Button";

function StartMenuScreen() {
  const navigation = useNavigation();
  
  return (
    <View style={styles.container}>
      <Heading headerText="Lizard Wizards"/>
      <View style={styles.buttonContainer}>
        <Button text="New Game" onPress={() => navigation.navigate("NewGame")} isActive={true}/>
        <Button text="Load Game" onPress={() => navigation.navigate("LoadGame")} isActive={false}/>
        <Button text="Credits" onPress={() => navigation.navigate("Credits")} isActive={true}/>
      </View>
    </View>
  );
}

function NewGameScreen() {
  return (
    <NewGame/>
  );
}

function LoadGameScreen() {
  return (
    <LoadGame/>
  );
}

function CreditsScreen() {
  return (
    <Credits/>
  );
}

const RootStack = createNativeStackNavigator({
  initialRouteName: "Start",
  screens: {
    Start: StartMenuScreen,
    NewGame: NewGameScreen,
    LoadGame: LoadGameScreen,
    Credits: CreditsScreen,
  }
});

const Navigation = createStaticNavigation(RootStack);

export default function StartMenu() {
  return <Navigation/>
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