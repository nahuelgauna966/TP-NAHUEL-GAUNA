import { Platform } from 'react-native';
import { getDatabase } from '../database/database';

// ─── Web storage helpers (localStorage) ─────────────────────────────────────
const WEB_KEY = 'contacts';

function webLoad() {
  try {
    return JSON.parse(localStorage.getItem(WEB_KEY) || '[]');
  } catch {
    return [];
  }
}

function webSave(contacts) {
  localStorage.setItem(WEB_KEY, JSON.stringify(contacts));
}

function webNextId(contacts) {
  return contacts.length > 0 ? Math.max(...contacts.map((c) => c.id)) + 1 : 1;
}

// ─── CRUD ────────────────────────────────────────────────────────────────────

export async function getAllContacts() {
  if (Platform.OS === 'web') {
    return webLoad().sort((a, b) => a.nombre.localeCompare(b.nombre));
  }
  const db = await getDatabase();
  return db.getAllAsync('SELECT * FROM contacts ORDER BY nombre ASC');
}

export async function getContactById(id) {
  if (Platform.OS === 'web') {
    return webLoad().find((c) => c.id === id) ?? null;
  }
  const db = await getDatabase();
  return db.getFirstAsync('SELECT * FROM contacts WHERE id = ?', id);
}

export async function addContact(nombre, telefono, email) {
  if (Platform.OS === 'web') {
    const contacts = webLoad();
    const newContact = { id: webNextId(contacts), nombre, telefono, email };
    webSave([...contacts, newContact]);
    return newContact.id;
  }
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO contacts (nombre, telefono, email) VALUES (?, ?, ?)',
    nombre,
    telefono,
    email
  );
  return result.lastInsertRowId;
}

export async function updateContact(id, nombre, telefono, email) {
  if (Platform.OS === 'web') {
    const contacts = webLoad().map((c) =>
      c.id === id ? { id, nombre, telefono, email } : c
    );
    webSave(contacts);
    return;
  }
  const db = await getDatabase();
  await db.runAsync(
    'UPDATE contacts SET nombre = ?, telefono = ?, email = ? WHERE id = ?',
    nombre,
    telefono,
    email,
    id
  );
}

export async function deleteContact(id) {
  if (Platform.OS === 'web') {
    webSave(webLoad().filter((c) => c.id !== id));
    return;
  }
  const db = await getDatabase();
  await db.runAsync('DELETE FROM contacts WHERE id = ?', id);
}
