import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { registerUser } from '../services/authService';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRegister = async () => {
    setErrorMsg('');
    if (!username.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('Por favor completá todos los campos.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const result = await registerUser(
        username.trim(),
        email.trim().toLowerCase(),
        password
      );
      if (result.success) {
        setSuccess(true);
      } else {
        setErrorMsg(result.error);
      }
    } catch (e) {
      setErrorMsg('Error inesperado al registrarse. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Crear Cuenta</Text>

        <CustomInput
          label="Nombre de usuario"
          value={username}
          onChangeText={setUsername}
          placeholder="Tu nombre"
          autoCapitalize="words"
        />

        <CustomInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="tu@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <CustomInput
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          placeholder="Mínimo 6 caracteres"
          secureTextEntry
        />

        {!!errorMsg && (
          <Text style={styles.errorText}>{errorMsg}</Text>
        )}

        {success ? (
          <>
            <Text style={styles.successText}>¡Cuenta creada correctamente!</Text>
            <CustomButton
              title="Ir al Login"
              onPress={() => navigation.goBack()}
            />
          </>
        ) : (
          <CustomButton
            title={loading ? 'Registrando...' : 'Registrarse'}
            onPress={handleRegister}
            disabled={loading}
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  successText: {
    color: '#16a34a',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2563eb',
    textAlign: 'center',
    marginBottom: 32,
  },
});
