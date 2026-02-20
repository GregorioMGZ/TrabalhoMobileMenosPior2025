import {Text, View, StyleSheet,} from 'react-native';
export default function Rola() {

return (
<View style={estilo.container}>
    <Text style={estilo.texto}>
      Quiz Do Balacobaco
    </Text>
     
</View>
);
}
const estilo=StyleSheet.create({
container: {
  alignItems: 'center',
  justifyContent: 'center',
  padding: 24,
},
texto: {
  margin: 24,
  marginTop: 0,
  fontSize: 30,
  fontweight: 'bold',
  textAlign: 'center',
},
});