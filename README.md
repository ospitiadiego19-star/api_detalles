# Guía 6 – Consumo de APIs en React Native + EXPO

## Estructura final que verás en el panel izquierdo de VS Code

```
UsuariosApp/
├── App.js
├── package.json
├── components/
│   ├── UserAvatar.js
│   └── UserCard.js
└── screens/
    ├── HomeScreen.js
    ├── UserListScreen.js
    └── UserDetailScreen.js
```

## Paso a paso completo

### 1. Requisitos previos
- Node.js LTS instalado (`node -v`)
- App **Expo Go** instalada en tu celular (Play Store / App Store)
- VS Code

### 2. Crear el proyecto base
Abre una terminal donde quieras crear el proyecto y ejecuta:

```bash
npx create-expo-app UsuariosApp
cd UsuariosApp
```

Esto genera automáticamente `package.json`, `App.js`, `app.json`, etc.
Ábrelo en VS Code:

```bash
code .
```

### 3. Instalar las librerías de navegación
El "menú" con Home y Usuario se hace con **React Navigation**:

```bash
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
npx expo install @expo/vector-icons
```

(`npx expo install` en vez de `npm install` es importante: instala la versión
exacta compatible con tu SDK de Expo.)

### 4. Crear las carpetas de componentes y pantallas
Desde la terminal, dentro de `UsuariosApp/`:

```bash
mkdir components screens
```

Verás las carpetas `components` y `screens` aparecer en el panel
izquierdo de VS Code.

### 5. Copiar los archivos
Copia dentro de cada carpeta los archivos que te generé:

- `App.js` → reemplaza el que trae el proyecto por defecto
- `components/UserAvatar.js`
- `components/UserCard.js`
- `screens/HomeScreen.js`
- `screens/UserListScreen.js`
- `screens/UserDetailScreen.js`

(Todos vienen listos en el .zip adjunto — solo arrástralos a las carpetas
correspondientes en VS Code.)

### 6. Ejecutar el proyecto

```bash
npx expo start
```

Se abrirá una pestaña en el navegador con un **código QR**.

### 7. Verlo en Expo Go
- **Celular y computador en la misma red WiFi**
- Abre la app **Expo Go**
- Escanea el código QR (Android: botón "Scan QR code" dentro de Expo Go;
  iPhone: cámara nativa)
- La app cargará el bundle y verás la pantalla **Home**

### 8. Probar el flujo completo
1. En **Home**, toca "Ir a Usuarios →" (o el ícono de Usuario en el menú
   inferior).
2. En **Usuarios** verás el spinner de carga y luego la lista de los
   10 usuarios de `https://jsonplaceholder.typicode.com/users`
   (cada fila es el componente `UserCard`, que a su vez usa `UserAvatar`).
3. Toca cualquier tarjeta → entras al **Detalle**, con toda la
   información: contacto, dirección/geolocalización y empresa.

## Cómo cumple cada requisito del laboratorio

| Requisito de la guía | Dónde está |
|---|---|
| `useState` para users/loading/error | `screens/UserListScreen.js` |
| `useEffect` para disparar el fetch una vez | `screens/UserListScreen.js` |
| `try / catch / finally` | `fetchUsersData()` en `UserListScreen.js` |
| Validar `response.ok` (fetch no rechaza promesa en error HTTP) | `UserListScreen.js` |
| `FlatList` con `data`, `keyExtractor`, `renderItem` | `UserListScreen.js` |
| Componente reutilizado dentro de otro (evitar repetir código) | `UserCard` usa `UserAvatar`; `UserListScreen` reutiliza `UserCard` una vez por usuario en vez de repetir JSX |
| 3 pantallas con menú Home/Usuario | `App.js` (Bottom Tab: Home / Usuarios → Stack: Lista → Detalle) |
| Información completa del usuario en la 3ra pantalla | `screens/UserDetailScreen.js` |

## Errores comunes
- **"Unable to resolve module..."** → te faltó instalar una librería, revisa
  el paso 3.
- **El QR no conecta** → celular y PC deben estar en la misma red WiFi (no
  redes de datos/invitado separadas). Si sigue sin funcionar, en la terminal
  donde corre `expo start` presiona `s` para cambiar a modo "tunnel".
- **Pantalla en blanco / "Something went wrong"** → revisa la consola de la
  terminal, casi siempre es un error de import (ruta mal escrita) o falta
  una librería.
