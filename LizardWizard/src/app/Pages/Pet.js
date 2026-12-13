import UnderConstruction from "./UnderConstruction";
import { View, Text, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';
import PetBox from "../Components/PetBox";
import PetInfoBox from "../Components/PetInfoBox";

export default function Pet({ route }) {
  const { pet } = route.params;
  return(
      <View>
        <Text>this is my pet</Text>
        <Text>{pet.petname} {pet.type} {pet.color}</Text>
      </View>     
  );
}