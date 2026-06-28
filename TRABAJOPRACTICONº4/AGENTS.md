# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

---

# Trabajo Práctico N°4 — App de Autenticación con SQLite

## Descripción
Aplicación React Native + Expo con autenticación de usuarios usando base de datos SQLite local.
Funciona en **Android, iOS y Web**.

## Estructura del proyecto
```
assets/        → Íconos, imágenes y splash screen
components/    → Componentes reutilizables (CustomInput, CustomButton)
database/      → Configuración e inicialización de SQLite (database.js)
screens/       → Pantallas: LoginScreen, RegisterScreen, HomeScreen
services/      → Lógica de negocio: authService.js (register, login, hash)
App.js         → Punto de entrada, navegación y estado de autenticación
```

## Comandos
- `npm start` → Iniciar servidor Expo
- `npm run web` → Abrir en navegador
- `npm run android` → Correr en Android
- `npm run ios` → Correr en iOS (solo macOS)

## Base de datos
- Motor: **expo-sqlite** (SQLite local)
- Archivo: `app.db`
- Tabla `users`: id, name, email, password_hash, created_at
- Contraseñas hasheadas con **SHA-256** via `expo-crypto`

## Notas técnicas
- Web SQLite requiere headers COEP/COOP (configurados en app.json)
- expo-sqlite web support es **alpha** — funciona para desarrollo/TP
- No usar `withExclusiveTransactionAsync` en web (no soportado)

