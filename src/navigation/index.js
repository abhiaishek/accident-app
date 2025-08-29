import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ReportFormScreen from '../screens/ReportFormScreen';
import SearchScreen from '../screens/SearchScreen';
import IncidentDetailScreen from '../screens/IncidentDetailScreen';
import { Text } from 'react-native';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Report" component={ReportFormScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="IncidentDetail" component={IncidentDetailScreen} options={{ title: 'Incident Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
