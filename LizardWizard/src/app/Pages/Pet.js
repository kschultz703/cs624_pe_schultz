import UnderConstruction from "./UnderConstruction";
import { View, Text, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';

export default function Pet({pets}) {
  return(
      <Text>{pets.petname}</Text>
  );
}