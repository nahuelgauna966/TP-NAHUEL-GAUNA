# CLAUDE.md

## Contexto

Trabajo Práctico Nº5 — App React Native + Expo para gestión de vehículos.

## Arquitectura clave

- **Estado de sesión:** `currentUser` vive en `App.js` y se pasa por props. `null` = no autenticado.
- **Navegación condicional:** `App.js` renderiza el Stack de Auth cuando `currentUser == null`, y el Stack de la app cuando está definido.
- **DB síncrona:** `expo-sqlite` v14 con `openDatabaseSync`. Todas las operaciones de DB son síncronas — no usar `await` con `getDb()` ni con las funciones de `vehicleService`.
- **`VehicleFormScreen` dual:** recibe `vehicleId` por `route.params` para edición; si no existe, opera en modo alta.
- **`VehicleListScreen`:** usa `useFocusEffect` para recargar la lista al volver de `VehicleFormScreen`.

## Convenciones de código

- Estilos con `StyleSheet.create` al final de cada archivo.
- Paleta: primario `#2563eb`, danger `#dc2626`, fondo `#f1f5f9`.
- Emails siempre en minúsculas antes de consultar/insertar en DB.
- Contraseñas hasheadas con SHA-256 via `expo-crypto`; nunca se guarda texto plano.

## Cómo extender

**Agregar campo al vehículo:**
1. `database/database.js` → agregar columna en `CREATE TABLE vehicles`
2. `services/vehicleService.js` → actualizar `addVehicle`, `updateVehicle`
3. `screens/VehicleFormScreen.js` → agregar `CustomInput` y estado local

**Agregar nueva pantalla:**
1. Crear archivo en `screens/`
2. Registrar en `App.js` dentro del Stack correspondiente (Auth o App)

**Cambiar la entidad del formulario:**
Reemplazar `VehicleFormScreen`, `VehicleListScreen`, `VehicleCard` y `vehicleService` con la nueva entidad.

## Seguridad

- Contraseñas: SHA-256 (expo-crypto), nunca texto plano en SQLite.
- No se transmite información a servidores externos; todo es local.
- Validación de campos obligatorios antes de toda operación de escritura.
