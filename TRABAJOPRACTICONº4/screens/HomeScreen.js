import React from 'react';
import { View, Text, StyleSheet, Alert, Platform } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function HomeScreen({ user, onLogout }) {
  const handleLogout = () => {
    if (Platform.OS === 'web') {
      // Alert.alert no soporta botones personalizados en web
      if (window.confirm('¿Estás seguro que querés cerrar sesión?')) {
        onLogout();
      }
    } else {
      Alert.alert(
        'Cerrar sesión',
        '¿Estás seguro que querés cerrar sesión?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Cerrar sesión', style: 'destructive', onPress: onLogout },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
          </Text>
        </View>
        <Text style={styles.welcome}>Bienvenido</Text>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.footer}>
        <CustomButton title="Cerrar Sesión" onPress={handleLogout} variant="secondary" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  welcome: {
    fontSize: 18,
    color: '#6B7280',
    marginBottom: 4,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  email: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: 32,
  },
});
