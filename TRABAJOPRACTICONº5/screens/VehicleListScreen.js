import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getVehicles, deleteVehicle } from '../services/vehicleService';
import VehicleCard from '../components/VehicleCard';

export default function VehicleListScreen({ navigation, currentUser }) {
  const [vehicles, setVehicles] = useState([]);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const loadVehicles = useCallback(() => {
    const data = getVehicles(currentUser.id);
    setVehicles(data);
  }, [currentUser.id]);

  useFocusEffect(loadVehicles);

  const handleDelete = (id) => {
    setPendingDeleteId(id);
  };

  const confirmDelete = (id) => {
    deleteVehicle(id);
    setPendingDeleteId(null);
    loadVehicles();
  };

  const cancelDelete = () => {
    setPendingDeleteId(null);
  };

  const handleEdit = (vehicle) => {
    navigation.navigate('VehicleForm', {
      vehicleId: vehicle.id,
      userId: currentUser.id,
    });
  };

  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <View style={styles.container}>
      {vehicles.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay vehículos cargados.</Text>
          <Text style={styles.emptyHint}>
            Volvé al menú para agregar uno.
          </Text>
        </View>
      ) : (
        <FlatList
          data={vehicles}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <VehicleCard
              vehicle={item}
              onEdit={() => handleEdit(item)}
              onDelete={() => handleDelete(item.id)}
              pendingDelete={pendingDeleteId === item.id}
              onConfirmDelete={() => confirmDelete(item.id)}
              onCancelDelete={cancelDelete}
            />
          )}
          ItemSeparatorComponent={renderSeparator}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  list: {
    padding: 16,
    paddingBottom: 32,
  },
  separator: {
    height: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 8,
  },
  emptyHint: {
    fontSize: 14,
    color: '#cbd5e1',
    textAlign: 'center',
  },
});
