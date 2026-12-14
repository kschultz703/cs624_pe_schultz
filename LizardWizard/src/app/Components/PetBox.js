import { StyleSheet, View, Image } from 'react-native';

export default function PetBox ({image, petType}) {
    return (
        <View style={styles.container}> 
            <View style={styles.petContainer}>
                <Image source={image} style={styles.image} resizeMode="contain" />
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
        width: "50%",
    },
    image: {
        height: 400,
    },
})