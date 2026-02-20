import { View, StyleSheet,Image} from 'react-native';
export default function Cerebro() {

return (
<View style={estilo.container}>
    
      <Image source={require('../assets/cerebro.png')} />
</View>
);
}
const estilo=StyleSheet.create({
container: {
  alignItems: 'center',
  justifyContent: 'center',
  padding: 24,
},
});

