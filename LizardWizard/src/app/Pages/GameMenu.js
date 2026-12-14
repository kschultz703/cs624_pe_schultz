import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';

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

function MarketScreen({username, money, addPet, updateMoney}) {
  return(
    <Market username={username} money={money} addPet={addPet} updateMoney={updateMoney}/>
  );
}

function AdventureScreen() {
  return(
    <Adventure/>
  )
}

export default function GameMenu({ save }) {
  const id = save.id;
  const username = save.username;
  const initialMoney = save.money;
  const initialPets = save.pets;
  const [pets, setPets] = useState(Array.isArray(initialPets) ? initialPets : []);
  const [money, setMoney] = useState(initialMoney);

  const addPet = (pet) => {
    setPets((prevPets) => [...prevPets, pet]);
  };

  const updateMoney = (amount) => {
    setMoney((prevMoney) => Number(prevMoney) + amount);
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
                  {(props) => <MarketScreen username={username} money={money} addPet={addPet} updateMoney={updateMoney} />}
                </Tab.Screen>
                <Tab.Screen name="Adventure">
                  {(props) => <AdventureScreen/>}
                </Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    </NavigationIndependentTree>
  );
}