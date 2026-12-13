import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function Announcement ({title, content}) {
    return (
        <View style={styles.container}> 
            <View style={styles.cardContainer}>
                <View style={styles.usernameContainer}>
                    <Text style={styles.username}>{title}</Text>
                </View>
                <View style={styles.moneyContainer}>
                    <Text style={styles.money}>{content}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
        marginRight: 10,
        marginLeft: 10,
    },
    cardContainer: {
        backgroundColor: "#4f5152",
        width: "70%",
        height: 230,
        borderColor: "black",
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: 20,
        alignItems: "center",
        marginBottom: 10,
    },
    userimage: {
        width: 70,
        height: 70
    },
    usernameContainer: {
        borderColor: 'black',
        width: "100%",
        borderBottomWidth: 1,
        alignItems: "center",
    },
    username: {
        color: "white",
        marginTop: 10,
        marginBottom: 10,
        fontWeight: "bold",
    },
    moneyContainer: {
        flexDirection: "row",
        alignSelf: "stretch",
        justifyContent: "flex-start",
        marginLeft: 15,
        marginTop: 10,
    },
    money: {
        color: "white",
        marginLeft: 10,
    },
})