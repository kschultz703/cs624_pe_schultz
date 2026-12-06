import { Text, TouchableHighlight, StyleSheet } from "react-native";

const Button = ({ text, onPress, isActive }) => (  
    <TouchableHighlight onPress={onPress}
                        style={[styles.button, 
                        isActive ? styles.enabled : styles.disabled]}>
        <Text style={styles.text}>
            {text}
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
    width: 200,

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
  }
});

export default Button