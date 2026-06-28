import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [nombre, setNombre] = useState('');

  const handleContinuar = () => {
    if (nombre.trim()) {
      navigation.navigate('Saludo', { nombre: nombre.trim() });
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.titulo}>Bienvenido</Text>
      <Text style={styles.subtitulo}>Ingresá tu nombre para continuar</Text>

      <TextInput
        style={styles.input}
        placeholder="Tu nombre..."
        placeholderTextColor="#aaa"
        value={nombre}
        onChangeText={setNombre}
        autoCapitalize="words"
      />

      <TouchableOpacity
        style={[styles.boton, !nombre.trim()]} 
        onPress={handleContinuar}
        disabled={!nombre.trim()}
      >
        <Text style={styles.botonTexto}>Continuar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
    color: '#1a1a2e',
  },
  boton: {
    width: '100%',
    backgroundColor: '#4a90e2',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  botonDeshabilitado: {
    backgroundColor: '#b0c4de',
  },
  botonTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
