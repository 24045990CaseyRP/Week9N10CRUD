import React, { useState, useEffect } from 'react';
import { StatusBar, View, Button, Text, TextInput, Alert } from 'react-native';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState("");
    const [pic, setPic] = useState("");
    const { id } = route.params;

    // 1. RETRIEVE DATA: Use useEffect to fetch current data when screen loads
    useEffect(() => {
        fetch('https://onlinecardappwebservice-tmj4.onrender.com/allcards')
            .then((response) => response.json())
            .then((myJson) => {
                // Find the specific card using the ID passed from Home
                const item = myJson.find((card) => card.id === id);
                if (item) {
                    setName(item.card_name);
                    setPic(item.card_pic);
                }
            })
            .catch((error) => {
                console.error("Error fetching card details:", error);
                Alert.alert("Error", "Could not load card data");
            });
    }, []);

    return (
        <View style={{ padding: 20 }}>
            <StatusBar />

            <Text style={{ fontWeight: 'bold' }}>Card Name:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
                value={name} // Shows the fetched data
                onChangeText={(text) => setName(text)}
            />

            <Text style={{ fontWeight: 'bold' }}>Card Pic URL:</Text>
            <TextInput
                style={{ borderWidth: 1, marginBottom: 20, padding: 5 }}
                value={pic} // Shows the fetched data
                onChangeText={(text) => setPic(text)}
            />

            <Button
                title='Update'
                onPress={() => {
                    const updatedCard = {
                        card_name: name,
                        card_pic: pic
                    };

                    fetch('https://onlinecardappwebservice-tmj4.onrender.com/editcard/' + id, {
                        method: 'PUT',
                        headers: {
                            "Accept": "application/json",
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(updatedCard)
                    })
                        .then((response) => {
                            if (response.ok) {
                                Alert.alert("Success", "Card updated successfully");
                                navigation.navigate('Home');
                            } else {
                                console.error("Server returned an error");
                                Alert.alert("Error", "Server could not update the card");
                            }
                        })
                        .catch((error) => {
                            console.error("Network error:", error);
                        });
                }}
            />

            <View style={{ marginVertical: 10 }} />

            <Button
                title='Delete'
                color="red"
                onPress={() => {
                    Alert.alert("Confirm", "Are you sure you want to delete this?", [
                        { text: "Cancel" },
                        {
                            text: "OK",
                            onPress: () => {
                                fetch('https://onlinecardappwebservice-tmj4.onrender.com/deletecard/' + id, {
                                    method: 'DELETE',
                                })
                                    .then(response => {
                                        if (response.ok) {
                                            navigation.navigate('Home');
                                        }
                                    });
                            }
                        }
                    ]);
                }}
            />
        </View>
    );
};

export default Edit;