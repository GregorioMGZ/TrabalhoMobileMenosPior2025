import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importando as telas
import botao from './pages/menu';
import perguntas from './pages/perguntas'

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="menu">
        <Stack.Screen name="menu" component={botao} />
        <Stack.Screen name="perguntas" component={perguntas} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
