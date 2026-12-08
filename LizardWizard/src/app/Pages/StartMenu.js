import { Text, View, StyleSheet } from "react-native";
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Credits from "./Credits";
import Heading from "../Components/Heading";
import Button from "../Components/Button";

function Start() {
  const navigation = useNavigation();
  
  return (
    <View style={styles.container}>
      <Heading headerText="Lizard Wizards"/>
      <View style={styles.buttonContainer}>
        <Button text="New Game" isActive={true}/>
        <Button text="Load Game" isActive={false}/>
        <Button text="Credits" onPress={() => navigation.navigate("Credit")} isActive={true}/>
      </View>
    </View>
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
    Start: Start,
    Credit: CreditsScreen,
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