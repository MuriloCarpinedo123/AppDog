import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {  NavigationContainer } from '@react-navigation/native';
import DogScreen from '../src/screen/DogScreen';
import LogScreen from '../src/screen/LogScreen';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

export default function App() {

  return (
    <NavigationContainer>
  <   Stack.Navigator initialRouteName='Dog'>
        <Stack.Screen name="Dog" component={DogScreen} />
        <Stack.Screen name="Log" component={LogScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}