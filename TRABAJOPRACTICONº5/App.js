import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { initDatabase } from './database/database';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import MainMenuScreen from './screens/MainMenuScreen';
import VehicleFormScreen from './screens/VehicleFormScreen';
import VehicleListScreen from './screens/VehicleListScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    initDatabase();
    setDbReady(true);
  }, []);

  if (!dbReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#2563eb' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
        >
          {currentUser == null ? (
            <>
              <Stack.Screen
                name="Login"
                options={{ headerShown: false }}
              >
                {(props) => (
                  <LoginScreen {...props} setCurrentUser={setCurrentUser} />
                )}
              </Stack.Screen>

              <Stack.Screen
                name="Register"
                component={RegisterScreen}
                options={{ title: 'Registrarse' }}
              />

              <Stack.Screen
                name="ForgotPassword"
                component={ForgotPasswordScreen}
                options={{ title: 'Recuperar Contraseña' }}
              />
            </>
          ) : (
            <>
              <Stack.Screen
                name="MainMenu"
                options={{ title: 'Menú Principal', headerBackVisible: false }}
              >
                {(props) => (
                  <MainMenuScreen
                    {...props}
                    currentUser={currentUser}
                    setCurrentUser={setCurrentUser}
                  />
                )}
              </Stack.Screen>

              <Stack.Screen
                name="VehicleForm"
                component={VehicleFormScreen}
                options={({ route }) => ({
                  title: route.params?.vehicleId
                    ? 'Editar Vehículo'
                    : 'Cargar Vehículo',
                })}
              />

              <Stack.Screen
                name="VehicleList"
                options={{ title: 'Lista de Vehículos' }}
              >
                {(props) => (
                  <VehicleListScreen {...props} currentUser={currentUser} />
                )}
              </Stack.Screen>
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
