import { ScrollView, Text } from 'react-native';
import PetBox from "../Components/PetBox";

const petImages = {
  gecko_blue: require("../../../assets/pets/gecko_blue.png"),
  gecko_green: require("../../../assets/pets/gecko_green.png"),
  gecko_orange: require("../../../assets/pets/gecko_orange.png"),
  gecko_purple: require("../../../assets/pets/gecko_purple.png"),
  gecko_red: require("../../../assets/pets/gecko_red.png"),
  gecko_yellow: require("../../../assets/pets/gecko_yellow.png"),
  frog_blue: require("../../../assets/pets/frog_blue.png"),
  frog_green: require("../../../assets/pets/frog_green.png"),
  frog_orange: require("../../../assets/pets/frog_orange.png"),
  frog_purple: require("../../../assets/pets/frog_purple.png"),
  frog_red: require("../../../assets/pets/frog_red.png"),
  frog_yellow: require("../../../assets/pets/frog_yellow.png"),
  salamander_blue: require("../../../assets/pets/salamander_blue.png"),
  salamander_green: require("../../../assets/pets/salamander_green.png"),
  salamander_orange: require("../../../assets/pets/salamander_orange.png"),
  salamander_purple: require("../../../assets/pets/salamander_purple.png"),
  salamander_red: require("../../../assets/pets/salamander_red.png"),
  salamander_yellow: require("../../../assets/pets/salamander_yellow.png"),
};

export default function Pet({ route }) {
  const { pet } = route.params;
  const image = petImages[`${pet.type}_${pet.color}`];
  
  return(
      <ScrollView>
        <PetBox image={image} name={pet.petname} type={pet.type} color={pet.color} element={pet.element}/>
      </ScrollView>     
  );
}