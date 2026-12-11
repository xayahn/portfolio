import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import AddScreen from './src/screens/AddScreen';
const Stack=createStackNavigator();
export default function App(){return <NavigationContainer><Stack.Navigator><Stack.Screen name="Home" options={{headerShown:false}} component={HomeScreen}/><Stack.Screen name="Detail" options={{title:'Report details'}} component={DetailScreen}/><Stack.Screen name="Add" options={{title:'New report'}} component={AddScreen}/></Stack.Navigator></NavigationContainer>;}
