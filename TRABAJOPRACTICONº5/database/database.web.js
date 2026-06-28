// Web fallback: expo-sqlite is native-only.
// Metro automatically picks this file on web platform.
// Uses an in-memory store — data resets on page reload.

let _users    = [];
let _vehicles = [];
let _nextUid  = 1;
let _nextVid  = 1;

const webDb = {
  execSync: () => {},

  runSync(sql, params = []) {
    const s = sql.trim().toUpperCase();

    if (s.startsWith('INSERT INTO USERS')) {
      const [username, email, password] = params;
      if (_users.find((u) => u.email === email)) {
        throw new Error('UNIQUE constraint failed: users.email');
      }
      const id = _nextUid++;
      _users.push({ id, username, email, password });
      return { lastInsertRowId: id, changes: 1 };
    }

    if (s.startsWith('UPDATE USERS')) {
      const [password, email] = params;
      const user = _users.find((u) => u.email === email);
      if (user) { user.password = password; return { changes: 1 }; }
      return { changes: 0 };
    }

    if (s.startsWith('INSERT INTO VEHICLES')) {
      const [marca, modelo, anio, user_id] = params;
      const id = _nextVid++;
      _vehicles.push({ id, marca, modelo, anio, user_id });
      return { lastInsertRowId: id, changes: 1 };
    }

    if (s.startsWith('UPDATE VEHICLES')) {
      const [marca, modelo, anio, id] = params;
      const v = _vehicles.find((v) => v.id === id);
      if (v) { v.marca = marca; v.modelo = modelo; v.anio = anio; }
      return { changes: 1 };
    }

    if (s.startsWith('DELETE FROM VEHICLES')) {
      const [id] = params;
      _vehicles = _vehicles.filter((v) => v.id !== id);
      return { changes: 1 };
    }

    return { changes: 0 };
  },

  getFirstSync(sql, params = []) {
    const s = sql.trim().toUpperCase();

    if (s.includes('FROM USERS') && s.includes('PASSWORD')) {
      const [email, password] = params;
      return _users.find((u) => u.email === email && u.password === password) ?? null;
    }

    if (s.includes('FROM VEHICLES') && s.includes('WHERE ID')) {
      const [id] = params;
      return _vehicles.find((v) => v.id === id) ?? null;
    }

    return null;
  },

  getAllSync(sql, params = []) {
    const s = sql.trim().toUpperCase();

    if (s.includes('FROM VEHICLES') && s.includes('USER_ID')) {
      const [user_id] = params;
      return [..._vehicles.filter((v) => v.user_id === user_id)].reverse();
    }

    return [];
  },
};

export function getDb() {
  return webDb;
}

export function initDatabase() {
  // No-op: in-memory store needs no initialization
}
