import { Text, View, StyleSheet } from "react-native";
import Heading from "../Components/Heading";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

export default function Home() {
  return (
    <View style={styles.page}>
      <Heading headerText="Home"/>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="CitiesNav">
          </Tab.Screen>
          <Tab.Screen name="AddCity">
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </View>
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