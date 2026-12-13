import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function Announcement ({title, content}) {
    return (
        <View style={styles.container}> 
            <View style={styles.cardContainer}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>{title}</Text>
                </View>
                <View style={styles.announcementContainer}>
                    <Text style={styles.announcement}>{content}</Text>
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
    },
    titleContainer: {
        borderColor: 'black',
        width: "100%",
        borderBottomWidth: 1,
        alignItems: "center",
    },
    title: {
        fontSize: 20,
        color: "white",
        marginTop: 10,
        marginLeft: 15,
        marginRight: 15,
        marginBottom: 10,
        fontWeight: "bold",
    },
    announcementContainer: {
        marginTop: 10,
        marginLeft: 15,
        marginRight: 15,
    },
    announcement: {
        color: "white",
    },
})