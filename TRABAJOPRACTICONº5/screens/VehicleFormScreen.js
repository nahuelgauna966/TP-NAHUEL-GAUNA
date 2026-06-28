import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {
  addVehicle,
  updateVehicle,
  getVehicleById,
} from '../services/vehicleService';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function VehicleFormScreen({ navigation, route }) {
  const { vehicleId, userId } = route.params ?? {};
  const isEditing = Boolean(vehicleId);

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [anio, setAnio] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEditing) {
      const vehicle = getVehicleById(vehicleId);
      if (vehicle) {
        setMarca(vehicle.marca);
        setModelo(vehicle.modelo);
        setAnio(vehicle.anio);
      }
    }
  }, [vehicleId]);

  const handleSubmit = () => {
    setErrorMsg('');
    if (!marca.trim() || !modelo.trim() || !anio.trim()) {
      setErrorMsg('Por favor completá todos los campos.');
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        updateVehicle(vehicleId, marca.trim(), modelo.trim(), anio.trim());
      } else {
        addVehicle(marca.trim(), modelo.trim(), anio.trim(), userId);
      }
      setSuccess(true);
    } catch {
      setErrorMsg('No se pudo guardar el vehículo.');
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
        <Text style={styles.title}>
          {isEditing ? 'Editar Vehículo' : 'Nuevo Vehículo'}
        </Text>

        <CustomInput
          label="Marca"
          value={marca}
          onChangeText={setMarca}
          placeholder="Ej: Toyota"
          autoCapitalize="words"
        />

        <CustomInput
          label="Modelo"
          value={modelo}
          onChangeText={setModelo}
          placeholder="Ej: Corolla"
          autoCapitalize="words"
        />

        <CustomInput
          label="Año"
          value={anio}
          onChangeText={setAnio}
          placeholder="Ej: 2022"
          keyboardType="numeric"
          maxLength={4}
        />

        {!!errorMsg && (
          <Text style={styles.errorText}>{errorMsg}</Text>
        )}

        {success ? (
          <>
            <Text style={styles.successText}>
              {isEditing ? 'Vehículo actualizado correctamente.' : 'Vehículo cargado correctamente.'}
            </Text>
            <CustomButton
              title="Volver"
              onPress={() => navigation.goBack()}
            />
          </>
        ) : (
          <CustomButton
            title={
              loading
                ? 'Guardando...'
                : isEditing
                ? 'Guardar Cambios'
                : 'Cargar Vehículo'
            }
            onPress={handleSubmit}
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
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 28,
    marginTop: 8,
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
