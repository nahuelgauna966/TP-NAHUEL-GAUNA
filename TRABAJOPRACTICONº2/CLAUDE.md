# CLAUDE.md — Trabajo Práctico N°3

## Consigna (14/04/2026)
Crear una aplicación con dos pantallas:
- **Pantalla 1:** Ingresar un nombre y presionar un botón para navegar.
- **Pantalla 2:** Mostrar un saludo con el nombre ingresado y un botón para volver.

## Convenciones del Código
- Componentes en `PascalCase`.
- Archivos de pantallas con sufijo `Screen.js` dentro de `/screens`.
- Estilos definidos con `StyleSheet.create()` al final de cada archivo.
- Navegación mediante `@react-navigation/native-stack`.

## Comandos Útiles
```bash
# Iniciar el servidor de desarrollo
npx expo start

# Correr en Android
npx expo start --android

# Correr en web
npx expo start --web
```

## Parámetros de Navegación
La pantalla `SaludoScreen` recibe el parámetro `nombre` via `route.params`:
```js
navigation.navigate('Saludo', { nombre: 'Juan' });
// En SaludoScreen: const { nombre } = route.params;
```
