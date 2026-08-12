import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// COMPONENTE 1: Home
// Pantalla de bienvenida. Desde el menú inferior (Tab Navigator)
// se accede a "Usuarios".
export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>APP</Text>
      </View>
      <Text style={styles.logo}>UsuariosApp</Text>
      <Text style={styles.title}>Explora perfiles reales</Text>
      <Text style={styles.subtitle}>
        Consumo de APIs desde React Native + EXPO
      </Text>

      <Text style={styles.description}>
        Usa el menú inferior para ir a{' '}
        <Text style={styles.bold}>Usuarios</Text> y consultar la lista de
        usuarios consumida de forma asíncrona desde{'\n'}
        https://jsonplaceholder.typicode.com/users
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Usuarios')}
      >
        <Text style={styles.buttonText}>Ir a Usuarios →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7f6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    color: '#39a900',
    fontWeight: '900',
    fontSize: 32,
    letterSpacing: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00324d',
    marginTop: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#7f8c8d',
    marginTop: 4,
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    color: '#2c3e50',
    lineHeight: 20,
    marginBottom: 30,
  },
  bold: {
    fontWeight: 'bold',
    color: '#39a900',
  },
  button: {
    backgroundColor: '#39a900',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
