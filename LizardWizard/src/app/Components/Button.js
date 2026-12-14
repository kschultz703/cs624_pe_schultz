import { Text, Image, TouchableHighlight, StyleSheet } from "react-native";

const Button = ({ text, image, onPress, isActive=true, buttonWidth=200 }) => (
    <TouchableHighlight onPress={onPress}
                        disabled={!isActive}
                        style={[styles.button, { width: buttonWidth },
                        isActive ? styles.enabled : styles.disabled]}>
        <Text style={styles.text}>
            {text}
            <Image source={image} style={styles.image}/>
        </Text>
    </TouchableHighlight>
)

const styles = StyleSheet.create({
  button: {
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
    marginBottom: 5,
    alignItems: "center",
  },
  enabled: {
    backgroundColor: "#47a9d1",
  },
  disabled: {
    backgroundColor: "#b5b5b5"
  },
  text: {
    color: "#ffffff",
    fontSize: 20,
  },
  image: {
    height: 20,
    width: 20,
  }
});

export default Button