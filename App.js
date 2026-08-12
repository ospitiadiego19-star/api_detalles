import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import UserListScreen from './screens/UserListScreen';
import UserDetailScreen from './screens/UserDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Sub-navegador de la pestaña "Usuarios": primero la lista (Componente 2),
// y al tocar una tarjeta entra al detalle (Componente 3).
function UsuariosStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="UserList"
        component={UserListScreen}
        options={{ title: 'Usuarios', headerShown: false }}
      />
      <Stack.Screen
        name="UserDetail"
        component={UserDetailScreen}
        options={{ title: 'Detalle de usuario' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      {/* Menú inferior con dos opciones: Home y Usuario */}
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#39a900',
          tabBarInactiveTintColor: '#7f8c8d',
          tabBarIcon: ({ color, size }) => {
            const iconName = route.name === 'Home' ? 'home' : 'people';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
        <Tab.Screen name="Usuarios" component={UsuariosStack} options={{ title: 'Usuario' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
