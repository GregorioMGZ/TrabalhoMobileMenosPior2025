import { Button, View } from 'react-native';

export default function botao({ navigation }) {
  return (
    <View>
      <Button 
        title="Ir para o quiz" 
        onPress={() => navigation.navigate('perguntas')} 
      />
    </View>
  );
}