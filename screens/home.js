import React, { useState } from 'react'
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native'
import { globalStyles } from '../styles/global';

export default function Home({ navigation }) {

    const [reviews, setReviews] = useState([
            {
                title: 'The Shawshank Redemption (1994)',
                body: 'A banker is sentenced to life in Shawshank prison and builds an unlikely friendship while quietly pursuing hope and freedom.',
                rating: 5,
                key: '1',
            },
            {
                title: 'The Dark Knight (2008)',
                body: 'Batman faces the Joker, a criminal mastermind who turns Gotham into chaos and tests the limits of justice.',
                rating: 5,
                key: '2',
            },
            {
                title: 'Inception (2010)',
                body: 'A skilled thief enters dreams to steal secrets, but his toughest job is planting an idea without being detected.',
                rating: 4,
                key: '3',
            },
            {
                title: 'Interstellar (2014)',
                body: 'A team of astronauts travels through a wormhole to find a new home for humanity as Earth becomes uninhabitable.',
                rating: 4,
                key: '4',
            },
            {
                title: 'Parasite (2019)',
                body: 'A poor family infiltrates a wealthy household, and the tension between classes spirals into dark, unexpected consequences.',
                rating: 5,
                key: '5',
            },

    ]);
    // const pressHandler = () => {
    //     navigation.navigate('ReviewDetails');
    // }
    return (
        <View style={globalStyles.container}>
            <FlatList
                data={reviews}
                keyExtractor={(item) => item.key}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => navigation.navigate('ReviewDetails', item)}>
                        <Text style={globalStyles.titleText}>{item.title}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}