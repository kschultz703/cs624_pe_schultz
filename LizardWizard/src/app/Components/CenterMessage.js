import { Text, View, StyleSheet } from 'react-native'

const CenterMessage = ({ message }) => (
  <View style={styles.emptyContainer}>
    <Text style={styles.message}>{message}</Text>
  </View>
)

const styles = StyleSheet.create({
  emptyContainer: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: "blue"
  },
  message: {
    alignSelf: 'center',
    fontSize: 20
  }
})

export default CenterMessage