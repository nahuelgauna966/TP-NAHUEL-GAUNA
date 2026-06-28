# CLAUDE.MD — Convenciones del proyecto

## Convenciones de código

### Nombrado
- Componentes: `PascalCase` (ej: `ContactItem`, `HomeScreen`)
- Funciones/variables: `camelCase` (ej: `getAllContacts`, `handleDelete`)
- Carpetas: `MAYÚSCULAS` según consigna (ASSETS, COMPONENTS, DATABASE, SCREENS, SERVICES)
- Archivos: `PascalCase.js` para componentes, `camelCase.js` para servicios/utilidades

### Base de datos
- Toda la lógica de apertura/cierre de conexión vive en `DATABASE/database.js`
- Las operaciones CRUD están encapsuladas en `SERVICES/contactService.js`
- Las pantallas/componentes **no** importan directamente desde `DATABASE/`

### Navegación
- Stack de 2 pantallas: `Home` → `Form`
- `FormScreen` acepta `route.params.contact` opcional para modo edición
- Al volver de `FormScreen`, `HomeScreen` recarga datos via `useFocusEffect`

### Validación
- La validación del formulario vive en `ContactForm.js`
- Campo `nombre` es obligatorio; `telefono` y `email` son opcionales
- El email se valida con regex básico solo si no está vacío

## Modelo de datos
```sql
CREATE TABLE contacts (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre   TEXT NOT NULL,
  telefono TEXT,
  email    TEXT
);
```

## Instrucciones para Claude
- Al modificar la base de datos, siempre usar los métodos de `expo-sqlite` async (`runAsync`, `getAllAsync`, `getFirstAsync`)
- No agregar dependencias externas sin justificación
- Mantener la separación de responsabilidades: DB → Services → Screens/Components
- Trabajo práctico universitario — mantener código simple y legible
