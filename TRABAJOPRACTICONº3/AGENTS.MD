# AGENT.MD — Contactos App

## Descripción
Aplicación móvil React Native (Expo) para gestión de contactos con persistencia en SQLite.

## Stack tecnológico
- **Expo SDK 56** — plataforma de desarrollo mobile
- **expo-sqlite** — base de datos local SQLite
- **React Navigation v7** — navegación entre pantallas (NativeStack)
- **React Native** — UI nativa

## Estructura del proyecto
```
TRABAJOPRACTICONº3/
├── App.js                      ← Entrada: NavigationContainer + Stack
├── app.json                    ← Configuración Expo
├── babel.config.js
├── package.json
├── ASSETS/                     ← Recursos estáticos (imágenes, fuentes)
├── COMPONENTS/
│   ├── ContactForm.js          ← Formulario reutilizable add/edit
│   └── ContactItem.js          ← Tarjeta de contacto con Editar/Eliminar
├── DATABASE/
│   └── database.js             ← openDatabase(), initDatabase()
├── SCREENS/
│   ├── HomeScreen.js           ← Lista de contactos + FAB agregar
│   └── FormScreen.js           ← Pantalla alta/edición
└── SERVICES/
    └── contactService.js       ← CRUD: getAllContacts, addContact, updateContact, deleteContact
```

## Flujo de la aplicación
1. `App.js` llama a `initDatabase()` al arrancar → crea la tabla si no existe
2. `HomeScreen` carga todos los contactos con `useFocusEffect` (recarga al volver)
3. Botón **+** navega a `FormScreen` (modo alta)
4. Botón **Editar** navega a `FormScreen` pasando el contacto (modo edición)
5. Botón **Eliminar** muestra un Alert de confirmación antes de borrar

## Comandos útiles
```bash
npx expo start          # Inicia el servidor de desarrollo
npx expo start --android
npx expo start --ios
```

## Agente IA
Este archivo describe el proyecto para ser utilizado como contexto por agentes de IA (GitHub Copilot, Claude, etc.).
