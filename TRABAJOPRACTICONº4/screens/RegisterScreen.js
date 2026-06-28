import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { registerUser } from '../services/authService';

export default function RegisterScreen({ navigation, onLoginSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegister = async () => {
    setErrorMsg('');
    if (password !== confirmPassword) {
      setErrorMsg('Las contraseñas no coinciden.');
      return;
    }
    setLoading(true);
    try {
      const user = await registerUser(name, email, password);
      // Redirigir directo al Home (funciona en web y mobile)
      onLoginSuccess(user);
    } catch (error) {
      setErrorMsg(error?.message || 'Ocurrió un error. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Crear cuenta</Text>
          <Text style={styles.subtitle}>Completá tus datos para registrarte</Text>
        </View>

        <View style={styles.form}>
          <CustomInput
            label="Nombre completo"
            value={name}
            onChangeText={(v) => { setName(v); setErrorMsg(''); }}
            placeholder="Juan Pérez"
          />
          <CustomInput
            label="Email"
            value={email}
            onChangeText={(v) => { setEmail(v); setErrorMsg(''); }}
            placeholder="ejemplo@correo.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <CustomInput
            label="Contraseña"
            value={password}
            onChangeText={(v) => { setPassword(v); setErrorMsg(''); }}
            placeholder="Mínimo 6 caracteres"
            secureTextEntry
          />
          <CustomInput
            label="Confirmar contraseña"
            value={confirmPassword}
            onChangeText={(v) => { setConfirmPassword(v); setErrorMsg(''); }}
            placeholder="Repetí tu contraseña"
            secureTextEntry
          />

          {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

          <CustomButton title="Crear cuenta" onPress={handleRegister} loading={loading} />
          <CustomButton
            title="¿Ya tenés cuenta? Iniciá sesión"
            onPress={() => navigation.navigate('Login')}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#FFFFFF' },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    marginBottom: 36,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  form: {
    width: '100%',
  },
  error: {
    color: '#DC2626',
    fontSize: 14,
    marginBottom: 12,
    textAlign: 'center',
  },
});
