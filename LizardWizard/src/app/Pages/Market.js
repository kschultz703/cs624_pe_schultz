import User from "../Components/User"
import Heading from "../Components/Heading"
import Button from "../Components/Button"
import { ScrollView, View, StyleSheet, Text, Image} from 'react-native'

const coin = require("../../../assets/images/coin.png")

export default function Market({username, money, updateMoney}) {
  return(
      <ScrollView>
        <User username={username} money={money}/>
        <Heading headerText="Magic Market"/>
        <View style={styles.buttonContainer}>
          <View style={styles.buttonRow}>
            <Button text="Adopt Random Pet" onPress={() => buyAdoptRandomPet(money, 250, updateMoney)}/>
            <Image source = {coin} style={styles.coin}/>
            <Text>250</Text>
          </View>
          <View style={styles.buttonRow}>
            <Button text="Change Type" onPress={() => buyChangeType(money, 500, updateMoney)} isActive={false}/>
            <Image source = {coin} style={styles.coin}/>  
            <Text>500</Text>
          </View>
          <View style={styles.buttonRow}>
            <Button text="Change Color" onPress={() => buyChangeColor(money, 500, updateMoney)} isActive={false}/>
            <Image source = {coin}  style={styles.coin}/>    
            <Text>500</Text>
          </View>
          <View style={styles.buttonRow}>
            <Button text="Change Element" onPress={() => buyChangeElement(money, 750, updateMoney)} isActive={false}/>
            <Image source = {coin} style={styles.coin}/>    
            <Text>750</Text>
          </View>
        </View>
      </ScrollView>
  );
}

function buyAdoptRandomPet(money, cost, updateMoney) {
  if(cost > money) {
    alert("You do not have enough money to purchase this item.");
  } else {
    alert("Thank you for your purchase! Your new random pet may be found in the Pet List menu.");
    updateMoney(-cost);
  }
}

function buyChangeType(money, cost, updateMoney) {
  if(cost > money) {
    alert("You do not have enough money to purchase this item.");
  } else {
    alert("You must complete Adventuring Level 3 to unlock this item.");
    // TODO: Implement after adventuring.
    // updateMoney(-cost);  
  }
}

function buyChangeColor(money, cost, updateMoney) {
  if(cost > money) {
    alert("You do not have enough money to purchase this item.");
  } else {
    alert("You must complete Adventuring Level 5 to unlock this item.");
    // TODO: Implement after adventuring.
    // updateMoney(-cost);   
  }
}

function buyChangeElement(money, cost, updateMoney) {
  if(cost > money) {
    alert("You do not have enough money to purchase this item.");
  } else {
    alert("You must complete Adventuring Level 10 to unlock this item.");
    // TODO: Implement after adventuring.
    // updateMoney(-cost);    
  }
}             

const styles = StyleSheet.create({
  container: {
    height: 500,
  },
  buttonContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  coin: {
    width: 20,
    height: 20
  },
});