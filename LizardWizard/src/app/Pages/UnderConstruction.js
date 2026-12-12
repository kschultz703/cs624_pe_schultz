import { Text, View, Image, StyleSheet } from "react-native";
import Heading from "../Components/Heading";

const image = require("../../../assets/images/construction.png");

export default function UnderConstruction() {
  return (
    <View style={styles.page}>
      <Heading headerText="Under Construction"/>
      <Image source={image}/>
      <Text>This page is currently under development. Please check back later!</Text>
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