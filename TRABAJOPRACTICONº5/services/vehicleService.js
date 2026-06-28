import { getDb } from '../database/database';

export function addVehicle(marca, modelo, anio, userId) {
  const db = getDb();
  const result = db.runSync(
    'INSERT INTO vehicles (marca, modelo, anio, user_id) VALUES (?, ?, ?, ?)',
    [marca, modelo, anio, userId]
  );
  return { success: true, vehicleId: result.lastInsertRowId };
}

export function getVehicles(userId) {
  const db = getDb();
  return db.getAllSync(
    'SELECT * FROM vehicles WHERE user_id = ? ORDER BY id DESC',
    [userId]
  );
}

export function getVehicleById(id) {
  const db = getDb();
  return db.getFirstSync('SELECT * FROM vehicles WHERE id = ?', [id]);
}

export function updateVehicle(id, marca, modelo, anio) {
  const db = getDb();
  db.runSync(
    'UPDATE vehicles SET marca = ?, modelo = ?, anio = ? WHERE id = ?',
    [marca, modelo, anio, id]
  );
  return { success: true };
}

export function deleteVehicle(id) {
  const db = getDb();
  db.runSync('DELETE FROM vehicles WHERE id = ?', [id]);
  return { success: true };
}
