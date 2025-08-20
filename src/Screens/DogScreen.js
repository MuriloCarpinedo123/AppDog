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

            <Text style={style.title}>Ótimo dia!</Text>
            <Text style={symbolicateStackTrace.subtitulo}>Como deseja acessar?</Text>


            <TouchableOpacity
            style={style.botao}
            onPress={() => navigation.navigate('LogScreen')}
            >
            <Text style={style.textobotao}>Como deseja acessar?</Text>
            </TouchableOpacity>
        </View>
        
    );


}

const styles =StyleSheet.create({
    







}




)

