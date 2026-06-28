import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function SaludoScreen({ route, navigation }) {
  const { nombre } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.emoji}>👋</Text>
        <Text style={styles.saludo}>¡Hola,</Text>
        <Text style={styles.nombre}>{nombre}!</Text>
        <Text style={styles.mensaje}>
          TRABAJO PRACTICO Nº 2, FUNCIONA CORRECTAMENTE
        </Text>
      </View>

      <TouchableOpacity style={styles.boton} onPress={() => navigation.goBack()}>
        <Text style={styles.botonTexto}>Volver</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4ff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  tarjeta: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 30,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  saludo: {
    fontSize: 28,
    color: '#7f8c8d',
    fontWeight: '400',
  },
  nombre: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  mensaje: {
    fontSize: 16,
    color: '#95a5a6',
    textAlign: 'center',
    lineHeight: 24,
  },
  boton: {
    width: '100%',
    backgroundColor: '#2ecc71',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#2ecc71',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  botonTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
