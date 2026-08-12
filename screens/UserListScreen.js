import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import UserCard from '../components/UserCard';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// COMPONENTE 2: Lista de usuarios
// - useState: users, loading, error (los 3 estados pedidos por la guía)
// - useEffect: dispara el fetch una sola vez al montar el componente
// - FlatList + UserCard: renderizado eficiente SIN repetir código,
//   ya que cada fila delega su UI al componente UserCard.
export default function UserListScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsersData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_URL);

      // fetch NO rechaza la promesa ante errores HTTP (404, 500...)
      // por eso validamos response.ok manualmente.
      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor');
      }

      const data = await response.json();
      setUsers(data); // jsonplaceholder/users trae exactamente 10 usuarios
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); // se ejecuta siempre: éxito o error
    }
  };

  useEffect(() => {
    fetchUsersData();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#39a900" />
        <Text style={styles.loadingText}>Cargando usuarios remotos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>⚠️ Ups! Ha ocurrido un fallo: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Usuarios del Sistema</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            // Al tocar la tarjeta navegamos al COMPONENTE 3 pasando
            // el usuario completo por parámetros de navegación.
            onPress={() => navigation.navigate('UserDetail', { user: item })}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f6' },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00324d',
    marginTop: 16,
    marginBottom: 6,
    marginLeft: 16,
  },
  listContent: { paddingBottom: 20 },
  loadingText: { marginTop: 10, color: '#7f8c8d' },
  errorText: { color: '#c0392b', fontWeight: 'bold', textAlign: 'center' },
});
