import React from 'react';
import { View, Text, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';
import CenterMessage from '../Components/CenterMessage';

export default class Pets extends React.Component {
  static navigationOptions = {
    title: 'Pets',
    headerTitleStyle: {
      color: 'white',
      fontSize: 20,
      fontWeight: '400',
    },
  };

  navigate = (item) => {
    this.props.navigation.navigate('Pet', { pet: item });
  };

  render() {
    const { pets } = this.props;
    return (
      <ScrollView contentContainerStyle={[!pets.length && { flex: 1 }]}>
        <View style={[!pets.length && { justifyContent: 'center', flex: 1 }]}>
          {!pets.length && <CenterMessage message="No saved cities!" />}
          {pets.map((item, index) => (
            <TouchableWithoutFeedback onPress={() => this.navigate(item)} key={index}>
              <View style={styles.petContainer}>
                <Text style={styles.petname}>{item.petname}</Text>
              </View>
            </TouchableWithoutFeedback>
          ))}
        </View>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  petContainer: {
    padding: 10,
    borderBottomWidth: 2,
    borderBottomColor: "blue",
  },
  petname: {
    fontSize: 20,
  },
});