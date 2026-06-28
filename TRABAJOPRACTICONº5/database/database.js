import * as SQLite from 'expo-sqlite';

let _db = null;

export function getDb() {
  if (!_db) {
    _db = SQLite.openDatabaseSync('app.db');
  }
  return _db;
}

export function initDatabase() {
  const db = getDb();

  db.execSync(`PRAGMA journal_mode = WAL;`);
  db.execSync(`PRAGMA foreign_keys = ON;`);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS users (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT    NOT NULL,
      email    TEXT    NOT NULL UNIQUE,
      password TEXT    NOT NULL
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS vehicles (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      marca    TEXT    NOT NULL,
      modelo   TEXT    NOT NULL,
      anio     TEXT    NOT NULL,
      user_id  INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}
