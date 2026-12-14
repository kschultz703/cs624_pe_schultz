import { StyleSheet, View, Image, Text, ScrollView, Platform } from 'react-native';

export default function PetBox ({image, name, type, color, element}) {
    return (
        <ScrollView>
            <View style={styles.container}> 
                <View style={styles.petContainer}>
                    <Image source={image} style={styles.image} resizeMode="contain" />
                </View>
                <View style={styles.detailsContainer}>
                    <Text style={styles.name}>{name}</Text>
                </View>
                <View style={styles.detailsContainer}>
                    <Text style={styles.details}>Type: {type}</Text>
                    <Text style={styles.details}>Color: {color}</Text>
                    <Text style={styles.details}>Element: {element}</Text>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 25,
        marginLeft: 10,
        marginRight: 10,
        marginBottom: 10,
    },
    petContainer: {
        backgroundColor: "#4f5152",
        borderColor: "black",
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
        width: "60%",
        height: 200,
        ...Platform.select({
        ios: {
          height: 200,
        },
        android: {
          height:200,
        },
        default: {
          height: 500,
        }}),
    },
    detailsContainer: {
        borderBottomWidth: 1,
        marginBottom: 10,
        width: "60%",
        justifyContent: "center",
        alignItems: "center",
    },
    name: {
        fontSize: 25,
        marginBottom: 10,
    },
    details: {
        fontSize: 20,
        marginBottom: 10,
    },
    image: {
        width: "60%",
    },
})