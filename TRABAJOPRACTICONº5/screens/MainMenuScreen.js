import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';

export default function MainMenuScreen({ navigation, currentUser, setCurrentUser }) {
  const [confirmLogout, setConfirmLogout] = useState(false);
  const handleLogout = () => setConfirmLogout(true);

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>
        Bienvenido, {currentUser.username}!
      </Text>

      <View style={styles.buttonsContainer}>
        <CustomButton
          title="Cargar Vehículo"
          onPress={() =>
            navigation.navigate('VehicleForm', { userId: currentUser.id })
          }
        />

        <CustomButton
          title="Ver Lista de Vehículos"
          onPress={() => navigation.navigate('VehicleList')}
          variant="secondary"
        />

        <CustomButton
          title="Cerrar Sesión"
          onPress={handleLogout}
          variant="danger"
        />

        {confirmLogout && (
          <View style={styles.confirmBox}>
            <Text style={styles.confirmText}>¿Segúro que querés cerrar sesión?</Text>
            <View style={styles.confirmActions}>
              <CustomButton
                title="Sí, salir"
                onPress={() => setCurrentUser(null)}
                variant="danger"
                style={styles.confirmBtn}
              />
              <CustomButton
                title="Cancelar"
                onPress={() => setConfirmLogout(false)}
                variant="secondary"
                style={styles.confirmBtn}
              />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 24,
    justifyContent: 'center',
  },
  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 48,
  },
  buttonsContainer: {
    gap: 8,
  },
  confirmBox: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fca5a5',
  },
  confirmText: {
    fontSize: 15,
    color: '#dc2626',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
  },
  confirmActions: {
    flexDirection: 'row',
    gap: 8,
  },
  confirmBtn: {
    flex: 1,
    marginTop: 0,
  },
});
