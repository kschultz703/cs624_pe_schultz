import UnderConstruction from "./UnderConstruction";
import User from "../Components/User"
import { View, Text, StyleSheet} from 'react-native'

export default function Home({username, money}) {
  return(
    <View>
      <User username={username} money={money}/>
    </View>
      
  );
}