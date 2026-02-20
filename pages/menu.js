
import React from 'react';
import { Button, View, Text, StyleSheet } from 'react-native';

export default function botao({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Bem-vindo ao Quiz!</Text>
      <Button style={styles.button}
        title="Ir para o Quiz" 
        onPress={() => navigation.navigate('perguntas')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f8ff',  // Cor de fundo suave
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',  // Cor do texto
  },
  button: {
    width: '80%',
    borderRadius: 10,
    backgroundColor: '#4CAF50',  // Cor do botão
  },
});