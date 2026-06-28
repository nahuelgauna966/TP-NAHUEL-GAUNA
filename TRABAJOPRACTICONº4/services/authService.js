import * as Crypto from 'expo-crypto';
import { getDatabase } from '../database/database';

async function hashPassword(password) {
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    password
  );
  return hash;
}

export async function registerUser(name, email, password) {
  if (!name || !email || !password) {
    throw new Error('Todos los campos son obligatorios.');
  }
  if (password.length < 6) {
    throw new Error('La contraseña debe tener al menos 6 caracteres.');
  }

  const db = await getDatabase();
  const existing = await db.getFirstAsync(
    'SELECT id FROM users WHERE email = ?',
    [email.toLowerCase().trim()]
  );
  if (existing) {
    throw new Error('Ya existe una cuenta con ese email.');
  }

  const password_hash = await hashPassword(password);
  await db.runAsync(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name.trim(), email.toLowerCase().trim(), password_hash]
  );

  const newUser = await db.getFirstAsync(
    'SELECT id, name, email, created_at FROM users WHERE email = ?',
    [email.toLowerCase().trim()]
  );
  return newUser;
}

export async function loginUser(email, password) {
  if (!email || !password) {
    throw new Error('Todos los campos son obligatorios.');
  }

  const db = await getDatabase();
  const user = await db.getFirstAsync(
    'SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?',
    [email.toLowerCase().trim()]
  );

  if (!user) {
    throw new Error('Email o contraseña incorrectos.');
  }

  const password_hash = await hashPassword(password);
  if (password_hash !== user.password_hash) {
    throw new Error('Email o contraseña incorrectos.');
  }

  const { password_hash: _, ...safeUser } = user;
  return safeUser;
}
