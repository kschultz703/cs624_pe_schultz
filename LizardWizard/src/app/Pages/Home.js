import UnderConstruction from "./UnderConstruction";
import User from "../Components/User"
import Announcement from "../Components/Announcement"
import { View, Text, StyleSheet, ScrollView} from 'react-native'

const announcement = "Welcome to Lizard Wizards";
const announcement_content = "";
const devlog = "Developer Log";
const devlog_content = "";
export default function Home({username, money}) {
  return(
    <View>
      <User username={username} money={money}/>
      <ScrollView>
        <Announcement title={announcement} content={announcement_content}/>
        <Announcement title={devlog} content={devlog_content}/>
      </ScrollView>
    </View>
  );
}