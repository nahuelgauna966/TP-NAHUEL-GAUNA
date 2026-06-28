import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

/**
 * Formulario reutilizable para agregar o editar un contacto.
 *
 * Props:
 *   initialValues – { nombre, telefono, email } para modo edición (opcional)
 *   onSubmit      – callback({ nombre, telefono, email })
 *   submitLabel   – texto del botón (default: 'Guardar')
 */
export default function ContactForm({
  initialValues,
  onSubmit,
  submitLabel = 'Guardar',
}) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setNombre(initialValues.nombre ?? '');
      setTelefono(initialValues.telefono ?? '');
      setEmail(initialValues.email ?? '');
    }
  }, [initialValues]);

  const validate = () => {
    const newErrors = {};
    if (!nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }
    if (email.trim() && !/\S+@\S+\.\S+/.test(email.trim())) {
      newErrors.email = 'Ingresá un email válido';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit({
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        email: email.trim(),
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre *</Text>
      <TextInput
        style={[styles.input, errors.nombre && styles.inputError]}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Ingresá el nombre completo"
        placeholderTextColor="#aaa"
      />
      {errors.nombre ? (
        <Text style={styles.errorText}>{errors.nombre}</Text>
      ) : null}

      <Text style={styles.label}>Teléfono</Text>
      <TextInput
        style={styles.input}
        value={telefono}
        onChangeText={setTelefono}
        placeholder="Ingresá el teléfono"
        placeholderTextColor="#aaa"
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={[styles.input, errors.email && styles.inputError]}
        value={email}
        onChangeText={setEmail}
        placeholder="Ingresá el email"
        placeholderTextColor="#aaa"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {errors.email ? (
        <Text style={styles.errorText}>{errors.email}</Text>
      ) : null}

      <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
        <Text style={styles.btnText}>{submitLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#fff',
    color: '#1a1a1a',
  },
  inputError: {
    borderColor: '#F44336',
  },
  errorText: {
    fontSize: 12,
    color: '#F44336',
    marginTop: 4,
  },
  btn: {
    backgroundColor: '#4CAF50',
    marginTop: 28,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
