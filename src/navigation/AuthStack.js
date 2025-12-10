import React from 'react';
import { Text, View } from 'react-native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ShortCode from '../Screens/ShortCode/ShortCode';
import Login from '../Screens/Auth/Login/Login';
import Signup from '../Screens/Auth/Signup/Signup';
import PhoneVerification from '../Screens/Auth/PhoneVerification/PhoneVerification';

const Stack = createNativeStackNavigator();

export default function () {
  return (
    <>
      <Stack.Screen
        name={'ShortCode'}
        component={ShortCode}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={'login'}
        component={Login}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'signUp'}
        component={Signup}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'OtpVerfication'}
        component={PhoneVerification}
        options={{ headerShown: false }}
      />
    </>
  );
}
