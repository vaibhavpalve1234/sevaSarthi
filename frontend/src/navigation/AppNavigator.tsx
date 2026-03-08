import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Calendar, User } from 'lucide-react-native';

import { AuthContext } from '../context/AuthContext';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import OtpScreen from '../screens/auth/OtpScreen';
import CustomerHomeScreen from '../screens/customer/CustomerHomeScreen';
import ServiceDetailsScreen from '../screens/customer/ServiceDetailsScreen';
import CustomerBookingsScreen from '../screens/customer/CustomerBookingsScreen';
import VendorDashboardScreen from '../screens/vendor/VendorDashboardScreen';
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import ProfileScreen from '../screens/shared/ProfileScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Login: { role: 'customer' | 'vendor' };
  Otp: { phone: string; role: 'customer' | 'vendor' };
  CustomerRoot: undefined;
  ServiceDetails: { service: any };
  VendorRoot: undefined;
  AdminRoot: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const tabOptions = {
  headerShown: false,
  tabBarActiveTintColor: '#2F6BFF',
  tabBarInactiveTintColor: '#64748b',
  tabBarStyle: {
    backgroundColor: '#0B132B',
    borderTopColor: '#1E293B',
  }
};

function CustomerTabs() {
  return (
    <Tab.Navigator screenOptions={tabOptions}>
      <Tab.Screen name="Home" component={CustomerHomeScreen} options={{ tabBarIcon: ({ color }) => <Home color={color} size={24} /> }} />
      <Tab.Screen name="Bookings" component={CustomerBookingsScreen} options={{ tabBarIcon: ({ color }) => <Calendar color={color} size={24} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color }) => <User color={color} size={24} /> }} />
    </Tab.Navigator>
  );
}

function VendorTabs() {
  return (
    <Tab.Navigator screenOptions={tabOptions}>
      <Tab.Screen name="Dashboard" component={VendorDashboardScreen} options={{ tabBarIcon: ({ color }) => <Calendar color={color} size={24} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color }) => <User color={color} size={24} /> }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Otp" component={OtpScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user.role === 'customer' && (
        <>
          <Stack.Screen name="CustomerRoot" component={CustomerTabs} />
          <Stack.Screen name="ServiceDetails" component={ServiceDetailsScreen} options={{ headerShown: true, title: 'Service Details', headerStyle: { backgroundColor: '#0B132B' }, headerTintColor: '#fff' }} />
        </>
      )}
      {user.role === 'vendor' && <Stack.Screen name="VendorRoot" component={VendorTabs} />}
      {user.role === 'admin' && (
        <Stack.Screen name="AdminRoot" component={AdminDashboardScreen} />
      )}
    </Stack.Navigator>
  );
}
