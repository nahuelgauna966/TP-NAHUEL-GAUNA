import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';

/**
 * Tarjeta de un contacto con botones Editar y Eliminar.
 *
 * Props:
 *   contact  – objeto { id, nombre, telefono, email }
 *   onEdit   – callback(contact)
 *   onDelete – callback(id)
 */
export default function ContactItem({ contact, onEdit, onDelete }) {
  const handleDelete = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(`¿Eliminar a ${contact.nombre}?`)) {
        onDelete(contact.id);
      }
      return;
    }
    Alert.alert(
      'Eliminar contacto',
      `¿Eliminar a ${contact.nombre}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => onDelete(contact.id),
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.nombre}>{contact.nombre}</Text>
        {contact.telefono ? (
          <Text style={styles.detail}>{contact.telefono}</Text>
        ) : null}
        {contact.email ? (
          <Text style={styles.detail}>{contact.email}</Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.btnEdit}
          onPress={() => onEdit(contact)}
        >
          <Text style={styles.btnText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnDelete} onPress={handleDelete}>
          <Text style={styles.btnText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginVertical: 6,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  info: {
    flex: 1,
  },
  nombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  detail: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  btnEdit: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
  },
  btnDelete: {
    backgroundColor: '#F44336',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 6,
  },
  btnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});
