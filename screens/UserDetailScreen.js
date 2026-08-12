import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity } from 'react-native';
import UserAvatar from '../components/UserAvatar';

// COMPONENTE 3: Detalle de usuario
// No vuelve a llamar a la API: recibe el usuario completo por
// route.params (ya lo trajimos en UserListScreen), y aquí mostramos
// TODA su información (dirección, geo, teléfono, sitio web, empresa).
export default function UserDetailScreen({ route }) {
  const { user } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <UserAvatar name={user.name} size={72} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.username}>@{user.username}</Text>
      </View>

      <Section title="Contacto">
        <Row label="Email" value={user.email} />
        <Row label="Teléfono" value={user.phone} />
        <TouchableOpacity onPress={() => Linking.openURL(`https://${user.website}`)}>
          <Row label="Sitio web" value={user.website} valueColor="#39a900" />
        </TouchableOpacity>
      </Section>

      <Section title="Dirección">
        <Row label="Calle" value={`${user.address.street}, ${user.address.suite}`} />
        <Row label="Ciudad" value={user.address.city} />
        <Row label="Código postal" value={user.address.zipcode} />
        <Row
          label="Geolocalización"
          value={`lat: ${user.address.geo.lat}, lng: ${user.address.geo.lng}`}
        />
      </Section>

      <Section title="Empresa">
        <Row label="Nombre" value={user.company.name} />
        <Row label="Eslogan" value={user.company.catchPhrase} />
        <Row label="Rubro (bs)" value={user.company.bs} />
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({ label, value, valueColor }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, valueColor && { color: valueColor }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f6' },
  content: { padding: 20, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 24 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#00324d', marginTop: 10 },
  username: { fontSize: 13, color: '#39a900', marginTop: 2 },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#39a900',
    textTransform: 'uppercase',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  rowLabel: { color: '#7f8c8d', fontSize: 13 },
  rowValue: { color: '#2c3e50', fontSize: 13, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
});
