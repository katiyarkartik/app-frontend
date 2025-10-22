import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LandingPage from '../features/LandingPage';
import Auth from '../features/Auth/screens';
import SplashScreen from '../features/Splash';

export type RootStackParamList = {
  LandingPage: undefined;
  Auth: undefined;
  SplashScreen:undefined
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigator() {
  return (
    <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen 
        name="SplashScreen" 
        component={SplashScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="LandingPage" 
        component={LandingPage} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Auth" 
        component={Auth} 
        options={{ headerShown: false }} 
      />
    </Stack.Navigator>
  );
}
