import { Text, View, StyleSheet } from "react-native";
import Heading from "../Components/Heading";

export default function Credits() {
  return (
    <View>
      <Heading headerText="About Lizard Wizards"/>
      <View style={styles.container}>
        <Text>Lizard Wizards began development in late 2026 as Kaylee Schultz's final project for CS 624.</Text>
        <Text>- Art -</Text>
        <Text>
          The art for Lizard Wizards was drawn haphazardly by Kaylee Schultz, who has never seen a lizard before in her life.
          No AI was used in the production of these images.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    bodyText: {
      fontSize: 20,
    }
});