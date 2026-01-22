import React from 'react'
import {View, StyleSheet, Text, Button} from 'react-native'
import { globalStyles } from '../styles/global';
export default function ReviewDetails({navigation, route}){
    const {title,rating,body} = route.params;
    return(
        <View style={globalStyles.container}>
            <Text style={globalStyles.titleText}>{title}</Text>
            <Text style={globalStyles.paragraph}>{body}</Text>
            <Text style={globalStyles.paragraph}>{rating}</Text>            
        </View>
    )
}
