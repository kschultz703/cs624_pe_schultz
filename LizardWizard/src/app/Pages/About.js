import { Text, View, StyleSheet } from "react-native";
import Heading from "../Components/Heading";

export default function Credits() {
  return (
    <View style={styles.page}>
      <Heading headerText="About Lizard Wizards"/>
      <View style={styles.container}>
        <Text style={styles.body}>Lizard Wizards began development in late 2026 as Kaylee Schultz's final project for CS 624.</Text>

        <Text>- Art -</Text>
        <Text style={styles.body}>
          The art for Lizard Wizards was drawn or edited haphazardly by Kaylee Schultz, who has never seen a lizard before in her life.
          No AI was used in the production of these images.
        </Text>

        <Text>- Contact Us -</Text>
        <Text style={styles.body}>
          For any questions regarding Lizard Wizards, please reach out to schultzkaylee@cityuniversity.edu.
        </Text>
      </View>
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