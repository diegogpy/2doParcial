
import { Text, View } from '@/components/Themed';
import { StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Perfil - Diego Fabian Gonzalez Reinoso</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Text style={styles.text}>Email: chi@gmail.com</Text>
      <Text style={styles.text}>Carrera: Ingenieria en Informatica</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    marginTop: 5,
  },
  separator: {
    marginVertical: 20,
    height: 1,
    width: '80%',
  },
});