import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import UserAvatar from './UserAvatar';

// UserCard = componente "sobre otro": usa UserAvatar adentro.
// Se reutiliza una vez por cada usuario dentro del FlatList de
// UserListScreen, así NO repetimos el JSX de la tarjeta 10 veces.
export default function UserCard({ user, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <UserAvatar name={user.name} />

      <View style={styles.info}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.username}>@{user.username}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#00324d',
  },
  username: {
    fontSize: 12,
    color: '#39a900',
    marginTop: 1,
  },
  email: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 2,
  },
  arrow: {
    fontSize: 24,
    color: '#c7c7c7',
    marginLeft: 6,
  },
});
