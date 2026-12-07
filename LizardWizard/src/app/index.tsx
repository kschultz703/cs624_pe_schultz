import App from "./App"
import {ImageBackground, StyleSheet} from 'react-native';

const backgroundImage = require("../../assets/images/background_transparent.png");

export default function Index() {
  return (
    //<ImageBackground source={backgroundImage} style={styles.background}>
      <App/>
    //</ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
});