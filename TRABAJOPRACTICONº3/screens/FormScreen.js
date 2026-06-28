import React from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import ContactForm from '../components/ContactForm';
import { addContact, updateContact } from '../services/contactService';

/**
 * Pantalla de alta / edición de un contacto.
 * Recibe `route.params.contact` cuando está en modo edición.
 */
export default function FormScreen({ navigation, route }) {
  const contact = route.params?.contact;
  const isEditing = !!contact;

  const handleSubmit = async ({ nombre, telefono, email }) => {
    try {
      if (isEditing) {
        await updateContact(contact.id, nombre, telefono, email);
      } else {
        await addContact(nombre, telefono, email);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el contacto. Intentá de nuevo.');
      console.error('Error al guardar contacto:', error);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <ContactForm
        initialValues={contact}
        onSubmit={handleSubmit}
        submitLabel={isEditing ? 'Actualizar contacto' : 'Agregar contacto'}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  content: {
    paddingBottom: 40,
  },
});
