import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { resetPassword } from '../services/authService';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleReset = async () => {
    setErrorMsg('');
    if (!email.trim() || !newPassword.trim()) {
      setErrorMsg('Por favor completá todos los campos.');
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg('La nueva contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      const result = await resetPassword(email.trim().toLowerCase(), newPassword);
      if (result.success) {
        setSuccess(true);
      } else {
        setErrorMsg(result.error);
      }
    } catch (e) {
      setErrorMsg('Error inesperado. Intentá de nuevo.');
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
        <Text style={styles.title}>Recuperar Contraseña</Text>
        <Text style={styles.subtitle}>
          Ingresá tu email y elegí una nueva contraseña.
        </Text>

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
          label="Nueva contraseña"
          value={newPassword}
          onChangeText={setNewPassword}
          placeholder="Mínimo 6 caracteres"
          secureTextEntry
        />

        {!!errorMsg && (
          <Text style={styles.errorText}>{errorMsg}</Text>
        )}

        {success ? (
          <>
            <Text style={styles.successText}>Contraseña actualizada correctamente.</Text>
            <CustomButton
              title="Volver al Login"
              onPress={() => navigation.goBack()}
            />
          </>
        ) : (
          <CustomButton
            title={loading ? 'Actualizando...' : 'Actualizar Contraseña'}
            onPress={handleReset}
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
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2563eb',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 32,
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
});
