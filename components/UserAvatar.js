import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Componente pequeño y reutilizable: dibuja un círculo con las iniciales
// del usuario. Lo usamos DENTRO de UserCard (componente sobre otro),
// así evitamos repetir esta lógica en cada tarjeta de la lista.
export default function UserAvatar({ name, size = 48 }) {
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={styles.text}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: '#39a900',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
