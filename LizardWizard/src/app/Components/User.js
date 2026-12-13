import React, { Component } from 'react';
import { StyleSheet, View, Image, Text, Platform } from 'react-native';

export default function User ({username, money}) {
        return (
            <View style={styles.container}> 
                <View style={styles.cardContainer}>
                    <View style={styles.cardImageContainer}>
                        <Image 
                            style={styles.cardImage}
                            source = {require("../../../assets/images/user.png")}
                        />
                    </View>
                    <View style={styles.usernameContainer}>
                        <Text style={styles.username}>{username}</Text>
                    </View>
                    <View>
                        <Text style={styles.money}>Coins: {money}</Text>
                    </View>
                </View>
            </View>
        );
}

const profileCardColor = "dodgerblue";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "right"
    },
    cardContainer: {
        backgroundColor: profileCardColor,
        width: 300,
        height: 400,
        borderColor: "black",
        borderWidth: 3,
        borderStyle: "solid",
        borderRadius: 20,
        alignItems: "center",
    },
    cardImageContainer: {
        backgroundColor: "white",
        borderWidth: 3,
        borderColor: "black",
        width: 120,
        height: 120,
        borderRadius: 60,
        alignItems: "center",
        marginTop: 30,
        paddingTop: 15
    },
    cardImage: {
        width: 80,
        height: 80
    },
    cardName: {
        color: 'white',
        marginTop: 30,
        fontWeight: "bold",
    },
    usernameContainer: {
        borderColor: 'black',
        borderBottomWidth: 3
    },
    username: {
        marginTop: 10,
        marginBottom: 10,
        fontWeight: "bold",
    },
    money: {
        marginTop: 10,
        marginRight: 40,
        marginLeft: 40,
        marginBottom: 10,
        fontStyle: 'italic'
    }
})