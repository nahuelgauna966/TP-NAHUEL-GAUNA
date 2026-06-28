import { Platform } from 'react-native';

let db = null;

/**
 * Abre (o reutiliza) la conexión a la base de datos SQLite (solo native).
 * @returns {Promise<SQLite.SQLiteDatabase>}
 */
export async function getDatabase() {
  if (Platform.OS === 'web') return null;
  if (!db) {
    const SQLite = await import('expo-sqlite');
    db = await SQLite.openDatabaseAsync('contacts.db');
  }
  return db;
}

/**
 * Crea la tabla de contactos si no existe (solo native).
 * Se debe llamar una vez al iniciar la app.
 */
export async function initDatabase() {
  if (Platform.OS === 'web') return;
  const database = await getDatabase();
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS contacts (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre   TEXT    NOT NULL,
      telefono TEXT,
      email    TEXT
    );
  `);
}
