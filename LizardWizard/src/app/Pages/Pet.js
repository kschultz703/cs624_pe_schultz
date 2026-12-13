import UnderConstruction from "./UnderConstruction";
import { View, Text, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';

export default function Pet({ route }) {
  const { pet } = route.params;
  return(
      <View>
        <Text>this is my pet</Text>
        <Text>{pet.petname}</Text>
      </View>     
  );
}