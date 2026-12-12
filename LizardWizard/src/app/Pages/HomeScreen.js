import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';

import Home from "./Home";
import Pets from "./Pets";
import Market from "./Market";
import Adventure from "./Adventure"

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function CitiesStackScreen({ cities }) {
  function CityPlaceholder() {
    return (
      <View>
        <Text>City Details Placeholder</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator>
      <Stack.Screen name="Cities">
        {(props) => <Cities {...props} cities={cities} />}
      </Stack.Screen>
      <Stack.Screen name="City" component={CityPlaceholder} />
    </Stack.Navigator>
  );
}

function CountryStackScreen({ countries }) {
  function CountryPlaceholder() {
    return (
      <View>
        <Text>Country Details Placeholder</Text>
      </View>
    )
  }

  return (
    <Stack.Navigator>
      <Stack.Screen name="Countries">
        {(props) => <Countries {...props} countries={countries} />}
      </Stack.Screen>
      <Stack.Screen name="Country" component={CountryPlaceholder} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [pets, setPets] = useState([]);
  const [money, setMoney] = useState();

  const addPet = (pet) => {
    setPets((prevPets) => [...prevPets, pet]);
  };

  const addMoney = (money) => {
    setMoney((prevMoney) => [...prevMoney, money]);
  };

  return (
    <NavigationIndependentTree>
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Home">
                {(props) => <HomeScreen/>}
                </Tab.Screen>
                <Tab.Screen name="Pets">
                {(props) => <PetScreen/>}
                </Tab.Screen>
                <Tab.Screen name="Market">
                    {(props) => <MarketScreen/>}
                </Tab.Screen>
                <Tab.Screen name="Adventure">
                    {(props) => <AdventureScreen/>}
                </Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    </NavigationIndependentTree>
  );
}