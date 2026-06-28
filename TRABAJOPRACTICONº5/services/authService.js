import * as Crypto from 'expo-crypto';
import { getDb } from '../database/database';

async function hashPassword(password) {
  return await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    password
  );
}

export async function registerUser(username, email, password) {
  const db = getDb();
  const hashed = await hashPassword(password);
  try {
    const result = db.runSync(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashed]
    );
    return { success: true, userId: result.lastInsertRowId };
  } catch (error) {
    if (error.message && error.message.includes('UNIQUE constraint failed')) {
      return { success: false, error: 'El email ya está registrado.' };
    }
    return { success: false, error: 'Error al registrar usuario.' };
  }
}

export async function loginUser(email, password) {
  const db = getDb();
  const hashed = await hashPassword(password);
  const user = db.getFirstSync(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, hashed]
  );
  if (user) {
    return { success: true, user };
  }
  return { success: false, error: 'Email o contraseña incorrectos.' };
}

export async function resetPassword(email, newPassword) {
  const db = getDb();
  const hashed = await hashPassword(newPassword);
  const result = db.runSync(
    'UPDATE users SET password = ? WHERE email = ?',
    [hashed, email]
  );
  if (result.changes > 0) {
    return { success: true };
  }
  return { success: false, error: 'No se encontró ningún usuario con ese email.' };
}
