import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function VehicleCard({ vehicle, onEdit, onDelete, pendingDelete, onConfirmDelete, onCancelDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.title}>
          {vehicle.marca} {vehicle.modelo}
        </Text>
        <Text style={styles.year}>Año: {vehicle.anio}</Text>
      </View>

      {pendingDelete ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmText}>¿Eliminar?</Text>
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.deleteBtn]}
              onPress={onConfirmDelete}
              activeOpacity={0.8}
            >
              <Text style={styles.actionBtnText}>Sí</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.cancelBtn]}
              onPress={onCancelDelete}
              activeOpacity={0.8}
            >
              <Text style={styles.cancelBtnText}>No</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, styles.editBtn]}
            onPress={onEdit}
            activeOpacity={0.8}
          >
            <Text style={styles.actionBtnText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, styles.deleteBtn]}
            onPress={onDelete}
            activeOpacity={0.8}
          >
            <Text style={styles.actionBtnText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  info: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
  },
  year: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  confirmBox: {
    alignItems: 'flex-end',
    gap: 4,
  },
  confirmText: {
    fontSize: 13,
    color: '#dc2626',
    fontWeight: '600',
    marginBottom: 4,
  },
  actionBtn: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  editBtn: {
    backgroundColor: '#2563eb',
  },
  deleteBtn: {
    backgroundColor: '#dc2626',
  },
  actionBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  cancelBtn: {
    backgroundColor: '#e2e8f0',
  },
  cancelBtnText: {
    color: '#1e293b',
    fontWeight: '600',
    fontSize: 13,
  },
});
