import React, { Component } from 'react';
import { StyleSheet, View, Image, Text, Platform } from 'react-native';

const userimage = require("../../../assets/images/user.png")
const coin = require("../../../assets/images/coin.png")

export default function User ({username, money}) {
        return (
            <View style={styles.container}> 
                <View style={styles.cardContainer}>
                    <View style={styles.userimageContainer}>
                        <Image 
                            style={styles.userimage}
                            source = {userimage}
                        />
                    </View>
                    <View style={styles.usernameContainer}>
                        <Text style={styles.username}>{username}</Text>
                    </View>
                    <View style={styles.moneyContainer}>
                        <Image 
                            style={styles.coin}
                            source = {coin}
                        />
                        <Text style={styles.money}>{money}</Text>
                    </View>
                </View>
            </View>
        );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "flex-end",
        marginTop: 10,
        marginRight: 10,
        marginLeft: 10,
        borderBottomWidth: 1,
    },
    cardContainer: {
        backgroundColor: "#4f5152",
        width: 250,
        height: 230,
        borderColor: "black",
        borderWidth: 1,
        borderStyle: "solid",
        borderRadius: 20,
        alignItems: "center",
        marginBottom: 10,
    },
    userimageContainer: {
        backgroundColor: "white",
        borderWidth: 4,
        borderColor: "black",
        width: 120,
        height: 120,
        borderRadius: 60,
        alignItems: "center",
        marginTop: 30,
        paddingTop: 15
    },
    userimage: {
        width: 70,
        height: 70
    },
    usernameContainer: {
        borderColor: 'black',
        width: 250,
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
    coin: {
        width: 20,
        height: 20
    },
})