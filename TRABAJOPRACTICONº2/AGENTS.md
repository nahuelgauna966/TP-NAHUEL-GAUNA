# AGENTS.md — Trabajo Práctico N°3

## Descripción del Proyecto
Aplicación móvil desarrollada con **React Native + Expo** que implementa navegación entre dos pantallas.

## Funcionalidades
- **Pantalla 1 (Home):** Campo de texto para ingresar un nombre y botón para navegar.
- **Pantalla 2 (Saludo):** Muestra un saludo personalizado con el nombre ingresado y botón para volver.

## Estructura del Proyecto
```
├── assets/          # Imágenes, íconos y recursos estáticos
├── components/      # Componentes reutilizables de UI
├── database/        # Configuración y modelos de base de datos
├── screens/         # Pantallas de la aplicación
│   ├── HomeScreen.js
│   └── SaludoScreen.js
├── services/        # Servicios, llamadas a APIs externas
├── App.js           # Punto de entrada y configuración de navegación
└── package.json
```

## Tecnologías
- React Native (Expo SDK 56)
- @react-navigation/native
- @react-navigation/native-stack

## Cómo correr
```bash
npx expo start
```
Escanear el QR con la app **Expo Go** en el celular, o presionar `w` para web.

## Notas
- Consultar docs en https://docs.expo.dev/versions/v56.0.0/ antes de modificar código.
