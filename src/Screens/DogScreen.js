import React from 'react';
import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native'

export default function DogScreen() {
    return (
        <View style={StyleSheet.container}>
            <Image
                source={require('./src/assets/casual_dog.png')}
                style={StyleSheet.image}
                resizeMode="contain"
            />
        </View>
        
    )


}

