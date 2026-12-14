import User from "../Components/User"
import Announcement from "../Components/Announcement"
import Heading from "../Components/Heading"
import { ScrollView} from 'react-native'

const announcement = "Welcome to Lizard Wizards";
const announcement_content =  "Hello, and welcome to Lizard Wizards! " +
                              "Several features of the site are still under development. " + 
                              "Please check the developer log for a list. ";
const devlog = "Developer Log";
const devlog_content =  "Upcoming features for Lizard Wizards include Adventure Mode, " +
                        " additional pet customizations, " +
                        "and accessibility features such as Light Mode / Dark Mode customization.";

export default function Home({username, money}) {
  return(
    <ScrollView>
      <User username={username} money={money}/>
      <Heading headerText="Announcements"/>
      <Announcement title={announcement} content={announcement_content}/>
      <Announcement title={devlog} content={devlog_content}/>
    </ScrollView>
  );
}