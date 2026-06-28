import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import SaludoScreen from './screens/SaludoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'TRABAJO PRACTICO Nº 2 / ALUMNO: NAHUEL GAUNA' }}
        />
        <Stack.Screen
          name="Saludo"
          component={SaludoScreen}
          options={{ title: 'MATERIA: DESARROLLO DE APLICACIONES MOVILES / PROFESOR: AGUSTIN BAPTISTA' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
