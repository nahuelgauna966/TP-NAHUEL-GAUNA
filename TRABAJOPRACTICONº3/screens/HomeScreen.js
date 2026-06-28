import React, { useState, useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import ContactItem from '../components/ContactItem';
import { getAllContacts, deleteContact } from '../services/contactService';

/**
 * Pantalla principal: lista todos los contactos y ofrece
 * un botón flotante (+) para agregar uno nuevo.
 */
export default function HomeScreen({ navigation }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadContacts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAllContacts();
      setContacts(data);
    } catch (error) {
      console.error('Error al cargar contactos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Recarga la lista cada vez que la pantalla entra en foco
  useFocusEffect(loadContacts);

  const handleDelete = async (id) => {
    await deleteContact(id);
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleEdit = (contact) => {
    navigation.navigate('Form', { contact });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={contacts}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ContactItem
            contact={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrapper}>
            <Text style={styles.emptyTitle}>Sin contactos</Text>
            <Text style={styles.emptySubtitle}>
            </Text>
          </View>
        }
        contentContainerStyle={
          contacts.length === 0 ? styles.emptyContainer : styles.listContent
        }
      />

      {/* Botón agregar */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Form', {})}
        activeOpacity={0.7}
      >
        <Text style={styles.fabText}>AGREGAR CONTACTO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 90,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyWrapper: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    backgroundColor: '#2196F3',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  fabText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
