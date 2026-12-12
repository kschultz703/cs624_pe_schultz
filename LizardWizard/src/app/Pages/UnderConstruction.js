import { Text, View, Image, Platform, StyleSheet } from "react-native";
import Heading from "../Components/Heading";

const image = require("../../../assets/images/construction.png");

export default function UnderConstruction() {
  return (
    <View style={styles.page}>
      <Heading headerText="Under Construction"/>
      <Image source={image} style={styles.image}/>
      <Text style={styles.text}>This page is currently under development. Please check back later!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    page: {
      alignItems: "center",
    },
    image: {
      marginTop: 100,
      ...Platform.select({
        ios: {
          height: "50%",
          width: "100%",
        },
        android: {
          height: "50%",
          width: "100%",
        },
        default: {
          height: 400,
          width: 750,
        },
      }),
    },
    text: {
      fontSize: 18,
      marginLeft: 10,
      marginRight: 10,
    }
});