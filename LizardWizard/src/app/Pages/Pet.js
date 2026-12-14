import UnderConstruction from "./UnderConstruction";
import { View, Text, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';
import PetBox from "../Components/PetBox";
import PetInfoBox from "../Components/PetInfoBox";

const userimage = require("../../../assets/images/user.png")

export default function Pet({ route }) {
  const { pet } = route.params;
  return(
      <View>
        <Text>this is my pet</Text>
        <Text>{pet.petname} {pet.type} {pet.color}</Text>
      </View>     
  );
}