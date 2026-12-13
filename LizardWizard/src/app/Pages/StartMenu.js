import { Text, View, StyleSheet } from "react-native";
import { createStaticNavigation, useNavigation, NavigationIndependentTree } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewGame from "./NewGame";
import LoadGame from "./LoadGame";
import About from "./About";
import GameMenu from "./GameMenu"
import Heading from "../Components/Heading";
import Button from "../Components/Button";

function StartMenuScreen() {
  const navigation = useNavigation();
  
  return (
    <View style={styles.container}>
      <Heading headerText="Lizard Wizards"/>
      <View style={styles.buttonContainer}>
        <Button text="New Game" onPress={() => navigation.navigate("NewGame")}/>
        <Button text="Load Game" onPress={() => navigation.navigate("LoadGame")}/>
        <Button text="About" onPress={() => navigation.navigate("About")}/>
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

function AboutScreen() {
  return (
    <About/>
  );
}

function GameMenuScreen({ route }) {
  return (
    <GameMenu gameData={route.params}/>
  );
}

const RootStack = createNativeStackNavigator({
  initialRouteName: "Start",
  screens: {
    Start: StartMenuScreen,
    NewGame: NewGameScreen,
    LoadGame: LoadGameScreen,
    About: AboutScreen,
    GameMenu: GameMenuScreen,
  }
});

const Navigation = createStaticNavigation(RootStack);

export default function StartMenu() {
  return (
    <Navigation/>
  )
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