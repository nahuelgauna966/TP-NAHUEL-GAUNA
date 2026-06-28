# AGENTS.md

## Descripción del proyecto

Aplicación móvil **React Native (Expo)** para gestión de vehículos con autenticación de usuarios — Trabajo Práctico Nº5.

## Stack tecnológico

| Capa           | Tecnología                        |
|----------------|-----------------------------------|
| Framework      | React Native + Expo SDK 52        |
| Lenguaje       | JavaScript (ES2020+)              |
| Navegación     | @react-navigation/native-stack v6 |
| Base de datos  | expo-sqlite v14 (SQLite local)    |
| Hash contraseñas | expo-crypto v13 (SHA-256)       |

## Estructura del proyecto

```
assets/          → Imágenes y fuentes estáticas
components/      → Componentes reutilizables UI
  CustomButton.js  → Botón con variantes primary/secondary/danger
  CustomInput.js   → TextInput estilizado con label
  VehicleCard.js   → Tarjeta de vehículo con botones Editar/Eliminar
database/
  database.js      → openDatabaseSync, initDatabase(), getDb()
services/
  authService.js   → registerUser, loginUser, resetPassword
  vehicleService.js → addVehicle, getVehicles, updateVehicle, deleteVehicle, getVehicleById
screens/
  LoginScreen.js
  RegisterScreen.js
  ForgotPasswordScreen.js
  MainMenuScreen.js
  VehicleFormScreen.js   → Modo alta y edición (param vehicleId)
  VehicleListScreen.js
App.js           → NavigationContainer + Stack condicional Auth / App
```

## Base de datos SQLite

### Tabla `users`
| Campo    | Tipo    | Notas                    |
|----------|---------|--------------------------|
| id       | INTEGER | PK AUTOINCREMENT         |
| username | TEXT    | Nombre visible           |
| email    | TEXT    | UNIQUE, en minúsculas    |
| password | TEXT    | SHA-256 hash             |

### Tabla `vehicles`
| Campo   | Tipo    | Notas                 |
|---------|---------|-----------------------|
| id      | INTEGER | PK AUTOINCREMENT      |
| marca   | TEXT    | Marca del vehículo    |
| modelo  | TEXT    | Modelo del vehículo   |
| anio    | TEXT    | Año del vehículo      |
| user_id | INTEGER | FK → users.id         |

## Comandos de desarrollo

```bash
npx expo start            # Servidor Expo (QR para dispositivo físico)
npx expo start --android  # Emulador Android
npx expo start --ios      # Simulador iOS
```

## Flujo de navegación

```
Login ──┬──> Register
        └──> ForgotPassword
         └── [login exitoso]
                └──> MainMenu ──┬──> VehicleForm (alta)
                                └──> VehicleList ──> VehicleForm (edición)
```
