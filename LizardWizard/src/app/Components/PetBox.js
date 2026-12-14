import { StyleSheet, View, Image } from 'react-native';

export default function PetBox ({image, petType}) {
    return (
        <View style={styles.container}> 
            <View style={styles.cardContainer}>
                <Image source={image}/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 25,
    },
    cardContainer: {
        backgroundColor: "#4f5152",
        width: "65%",
        minHeight: 250,
        borderColor: "black",
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: 20,
        alignItems: "center",
        marginBottom: 10,
    }
})