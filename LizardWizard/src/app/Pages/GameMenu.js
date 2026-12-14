import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';

import Home from "./Home";
import Pets from "./Pets";
import Pet from "./Pet";
import Market from "./Market";
import Adventure from "./Adventure"

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeScreen({username, money}) {
  return(
    <Home username={username} money={money}/>
  );
}

function PetsStackScreen({ pets }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Pets">
        {(props) => <Pets {...props} pets={pets} />}
      </Stack.Screen>
      <Stack.Screen name="Pet">
        {(props) => <Pet {...props}/>}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function MarketScreen({username, money}) {
  return(
    <Market username={username} money={money}/>
  );
}

function AdventureScreen() {
  return(
    <Adventure/>
  )
}

export default function GameMenu({ gameData }) {
  const { id, username, money: initialMoney, pets: initialPets } = gameData;
  const [pets, setPets] = useState(Array.isArray(initialPets) ? initialPets : []);
  const [money, setMoney] = useState(initialMoney);

  const addPet = (pet) => {
    setPets((prevPets) => [...prevPets, pet]);
  };

  const updateMoney = (money) => {
    setMoney((prevMoney) => [...prevMoney, money]);
  };

  return (
    <NavigationIndependentTree>
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name="Home">
                  {(props) => <HomeScreen username={username} money={money}/>}
                </Tab.Screen>
                <Tab.Screen name="Pet List">
                  {(props) => <PetsStackScreen {...props} pets={pets}/>}
                </Tab.Screen>
                <Tab.Screen name="Market">
                  {(props) => <MarketScreen username={username} money={money} updateMoney={updateMoney} />}
                </Tab.Screen>
                <Tab.Screen name="Adventure">
                  {(props) => <AdventureScreen/>}
                </Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    </NavigationIndependentTree>
  );
}