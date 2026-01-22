import React, { useState, useEffect } from 'react';
import { StatusBar, Button, FlatList, StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';

const Home = ({ navigation }) => {
    const [myData, setMyData] = useState([]);
    const [fullData, setFullData] = useState([]); // Replaced global originalData

    const myurl = "https://onlinecardappwebservice-tmj4.onrender.com/allcards";

    useEffect(() => {
        fetch(myurl)
            .then((response) => response.json())
            .then((myJson) => {
                setMyData(myJson);
                setFullData(myJson);
            })
            .catch((error) => console.error(error)); // Added error handling
    }, []);

    const FilterData = (text) => {
        if (text !== '') {
            let myFilteredData = fullData.filter((item) =>
                item.card_name.toLowerCase().includes(text.toLowerCase())
            );
            setMyData(myFilteredData);
        } else {
            setMyData(fullData);
        }
    };

    const CardImage = ({ uri }) => {
        const [hasError, setHasError] = useState(false);

        if (!uri || hasError) {
            return (
                <View>
                    <Text>Image Not Found</Text>
                </View>
            );
        }

        return (
            <Image
                source={{ uri: uri }}
                style={{ width: 150, height: 200, margin: 10 }}
                onError={() => setHasError(true)}
            />
        );
    };

    const renderItem = ({ item }) => {
        return (
            <TouchableOpacity
                onPress={() => {
                    navigation.navigate('Edit', {
                        id: item.id,
                        name: item.card_name,
                        pic: item.card_pic
                    });
                }}
            >
                <View style={{ flexDirection: "row", alignItems: "center", borderWidth: 1, marginBottom: 5 }}>
                    <View style={{ flex: 1 }}>
                        <Text style={{ fontWeight: "bold", margin: 10 }}>{item.card_name}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        {/* Use our new sub-component here */}
                        <CardImage uri={item.card_pic} />
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{ flex: 1, padding: 10 }}>
            <StatusBar translucent={false} />
            <Text style={{ fontWeight: "bold" }}>Search:</Text>
            <TextInput
                style={{ borderWidth: 1, padding: 5, marginBottom: 10 }}
                onChangeText={(text) => FilterData(text)}
            />
            <Button title='Add Card' onPress={() => navigation.navigate("Add")} />
            <FlatList
                style={{ marginTop: 10 }}
                data={myData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()} // Added keyExtractor
            />
        </View>
    );
};

export default Home;