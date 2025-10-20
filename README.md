
# Generador de Códigos QR - Proyecto Netlify (lista para desplegar)

## Qué contiene
- `frontend/` — sitio estático (HTML, CSS, JS) que permite generar QRs desde el cliente usando la API de Google Charts.
- `netlify/functions/` — 3 funciones serverless:
  - `generate-qr`: Devuelve la URL de la imagen QR construida.
  - `save-qr`: Guarda (en memoria) metadatos del QR recibido (POST).
  - `get-qr-list`: Devuelve la lista de QRs guardados (en memoria).
- `netlify.toml` — configuración de despliegue para Netlify.

## Cómo desplegar en Netlify
1. Subir este repositorio a GitHub (o GitLab).
2. Crear cuenta en https://www.netlify.com/ y conectar el repo.
3. Netlify detectará `netlify.toml` y usará `frontend` como carpeta pública y `netlify/functions` para funciones.
4. Después de deploy, abre la URL pública y prueba la app.

> Nota: Las funciones usan almacenamiento en memoria (para que sea simple y rápido). En un entorno real deberías usar una base de datos (Firestore, FaunaDB, DynamoDB) o Storage para persistencia.

## Uso local (desarrollo)
Instala Netlify CLI:
```
npm i -g netlify-cli
```
Desde la raíz del proyecto:
```
netlify dev
```
Esto ejecutará el frontend y las funciones localmente.

## Archivos importantes
- `frontend/index.html` — interfaz
- `frontend/script.js` — lógica cliente (genera QR, llama funciones)
- `netlify/functions/*.js` — funciones serverless

## Licencia
Libre para usar y adaptar. Buena suerte con tu entrega :)


# 📱 Generador de Códigos QR

Este proyecto es una aplicación web simple para generar **códigos QR personalizados** a partir de texto o enlaces.  
Está dividido en **frontend (HTML, CSS, JS)** y **backend (Netlify Functions con Node.js)**.

---

## 🚀 Estructura del Proyecto

```
qr/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── netlify/
│   └── functions/
│       └── generateQR.js
│
├── netlify.toml
└── README.md
```

---

## ⚙️ netlify.toml

Este archivo le dice a **Netlify** cómo ejecutar y servir la aplicación.

```toml
[build]
  publish = "frontend"
  functions = "netlify/functions"

[dev]
  command = "echo 'Use Netlify CLI to run locally: netlify dev'"
```

---

## 🧠 Cómo Funciona

- El **frontend** tiene un campo de texto donde el usuario ingresa una URL o texto.
- Al hacer clic en “Generar”, el **JavaScript** envía la información al backend.
- El **backend (Netlify Function)** usa una librería de Node.js para crear el código QR.
- El código generado se muestra en pantalla.

---

## 🧩 Backend (Netlify Function)

Ejemplo de `netlify/functions/generateQR.js`:

```js
import QRCode from "qrcode";

export async function handler(event) {
  const { text } = JSON.parse(event.body);

  try {
    const qr = await QRCode.toDataURL(text);
    return {
      statusCode: 200,
      body: JSON.stringify({ qr }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Error generando el código QR" }),
    };
  }
}
```

---

## 💻 Ejecución Local

1. Instala el CLI de Netlify (solo una vez):
   ```bash
   npm install -g netlify-cli
   ```

2. Entra a la carpeta del proyecto:
   ```bash
   cd qr
   ```

3. Ejecuta el entorno local:
   ```bash
   netlify dev
   ```

4. Abre en tu navegador el enlace que te dé Netlify, por ejemplo:
   ```
   http://localhost:8888
   ```

---

## 🌍 Despliegue en la nube

1. Inicia sesión en Netlify:
   ```bash
   netlify login
   ```

2. Conecta el proyecto:
   ```bash
   netlify init
   ```

3. Luego despliega:
   ```bash
   netlify deploy --prod
   ```

---

## 🧾 Notas

- El frontend puede ser HTML, CSS y JS puro.
- El backend se ejecuta automáticamente con las **Netlify Functions**.
- No necesitas un servidor Node.js externo.
- Puedes personalizar los colores y estilos del QR.

---

## 📸 Ejemplo de uso

1. Ingresa un texto o enlace.
2. Haz clic en **“Generar QR”**.
3. El código QR se mostrará en pantalla.
4. Puedes descargarlo haciendo clic derecho → *Guardar imagen como*.

---

## 🚀 Despliegue en Netlify

Sigue estos pasos para subir y publicar el proyecto en **Netlify** fácilmente.

### 🧩 Estructura de carpetas
Asegúrate de tener el proyecto organizado así:

```
qr/
├── index.html
├── styles.css
├── script.js
└── netlify.toml
```

> 💡 Si tienes una carpeta `frontend/`, mueve los archivos a la raíz antes de subirlos.

---

### ⚙️ 1. Inicia sesión en Netlify

Abre la terminal dentro del proyecto (`qr/`) y ejecuta:

```bash
netlify login
```

Esto abrirá el navegador para que inicies sesión automáticamente.

---

### 🏗️ 2. Inicializa el proyecto

Ejecuta:

```bash
netlify init
```

Durante el proceso:

- Selecciona tu **Team**.
- Cuando pregunte por el **nombre del proyecto**, puedes escribir algo como:
  ```
  qr-generator-final
  ```
- Cuando pregunte si quieres configurar los *build settings*, responde:
  ```
  No
  ```
- Y cuando pida la carpeta a publicar, escribe:
  ```
  .
  ```

---

### 🌍 3. Primer despliegue manual

Ejecuta:

```bash
netlify deploy
```

Cuando te pida el directorio a publicar, escribe:
```
.
```

Luego aparecerá un mensaje como:

```
Website Draft URL: https://qr-generator-final--tuusuario.netlify.app
```

Ese enlace ya estará **online en modo borrador** ✅

---

### 🚀 4. Publicar oficialmente

Una vez verifiques que todo funciona, ejecuta:

```bash
netlify deploy --prod
```

Te devolverá tu URL final, por ejemplo:

```
https://qr-generator-final.netlify.app
```

Esa será tu **versión pública** lista para entregar o mostrar al profesor 💯

---

### ⚙️ 5. Archivo netlify.toml

Este archivo define cómo Netlify debe servir el sitio:

```toml
[build]
  publish = "."
  command = ""

[dev]
  command = "echo 'Use Netlify CLI para correr localmente'"
```
