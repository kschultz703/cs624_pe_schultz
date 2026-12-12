import { Text, View, StyleSheet } from "react-native";
import Heading from "../Components/Heading";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';
import UnderConstruction from "./UnderConstruction";

const Tab = createBottomTabNavigator();

export default function Home() {
  return(
      <UnderConstruction/>
  );
}

const styles = StyleSheet.create({
    page: {
      alignItems: "center",
    },
    container: {
        alignItems: 'center',
        marginTop: 50,
        borderBottomColor: "#222222",
        borderBottomWidth: 1,
        width: "50%",
    },
    headerText: {
        fontSize: 40,
        color: '#222222',
    },
    body: {
      fontSize: 15,
      marginTop: 15,
      marginBottom: 15,
    }
});