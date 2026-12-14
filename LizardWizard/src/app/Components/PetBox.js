import { StyleSheet, View, Image, Text, ScrollView } from 'react-native';
import Heading from "./Heading";

export default function PetBox ({image, name, type, color}) {
    return (
        <ScrollView>
            <View style={styles.container}> 
                <View style={styles.petContainer}>
                    <Image source={image} style={styles.image} resizeMode="contain" />
                </View>
            </View>
        </ScrollView>
)}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 25,
        marginLeft: 10,
        marginRight: 10,
        marginBotton: 10,
    },
    petContainer: {
        backgroundColor: "#4f5152",
        borderColor: "black",
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: 20,
        alignItems: "center",
        marginBottom: 10,
        width: "80%",
        height: 500,
    },
    nameContainer: {
        borderBottomWidth: 1,
    },
    name: {
        fontSize: 25,
    },
    detailsContainer: {
        width: "40%",
        justifyContent: "top",
        marginLeft: 20,
    },
    details: {
        fontSize: 20,
    },
    image: {
        width: "40%",
    },
})