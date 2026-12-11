import { Text, View, StyleSheet } from "react-native";
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoadGame from "./LoadGame";
import Home
import Heading from "../Components/Heading";
import Button from "../Components/Button";

const save1 = "Game #1";
const save2 = "Game #2";
const save3 = "Game #2";

function LoadGameScreen() {
  const navigation = useNavigation();
  
  return (
    <View style={styles.container}>
      <Heading headerText="Load Game"/>
      <View style={styles.buttonContainer}>
        <Button text="Game #1" onPress={load(save1)} isActive={true}/>
        <Button text="Game #2" onPress={load(save2)} isActive={false}/>
        <Button text="Game #3" onPress={load(save3)} isActive={true}/>
      </View>
    </View>
  );
}

function LoadGameScreen() {
  return (
    <LoadGame/>
  );
}

function load(save) {
  console.log(save)
}

function HomeScreen() {
  //return (
  //);
}

const RootStack = createNativeStackNavigator({
  initialRouteName: "LoadGame",
  screens: {
    LoadGame: LoadGameScreen,
    Home: HomeScreen,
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