# StockSync — Sistema Multiplataforma de Gestión de Inventarios

Proyecto académico desarrollado para la asignatura **Arquitectura de Software**, implementado bajo una arquitectura **Cliente-Servidor con API REST** y documentado mediante el **Modelo C4**.

## 📁 Estructura del Repositorio

* `/database`: Script SQL (`database.sql`) para la creación de la base de datos y datos iniciales en MySQL/MariaDB.
* `/backend`: API REST centralizada desarrollada en Node.js y Express (`server.js` y `package.json`).
* `/web`: Aplicación cliente responsiva en HTML5, Bootstrap y JavaScript (`index.html`).
* `/escritorio`: Código fuente y archivo ejecutable compilado para Windows (`.exe`) desarrollado con Electron.
* `/movil`: Código fuente y paquete instalador Android (`.apk`) compilado con Capacitor.
* `/diagramas`: Diagramas arquitectónicos del sistema (Modelo C4 y Secuencia).

---

## ⚙️ Instrucciones de Instalación y Ejecución

### 1. Base de Datos (MySQL / MariaDB)
1. Abrir el gestor de base de datos (phpMyAdmin, MySQL Workbench o consola).
2. Importar o ejecutar el archivo `database/database.sql`.
3. Esto creará automáticamente la base de datos `stocksync_db` y la tabla `productos` con registros de prueba.

### 2. Backend (API REST en Node.js)
1. Abrir una terminal en la carpeta `/backend`.
2. Instalar las dependencias ejecutando:
   ```bash
   npm install express mysql2 cors
   ```
3. Verificar las credenciales de conexión a MySQL dentro de `server.js` (usuario `root` por defecto).
4. Iniciar el servidor con:
   ```bash
   node server.js
   ```
   *El servidor quedará activo en `http://localhost:3000`.*

### 3. Ejecución de los Entornos Cliente
* **Entorno Web:** Abrir https://jairolondonot-eng.github.io/Proyecto/web/index.html en cualquier navegador web moderno (o mediante Live Server).
* **Entorno Escritorio:** Ejecutar el instalador/aplicación `.exe https://drive.google.com/file/d/1VYIV7yihGRODvgaH-J2QlcyB3pJ-4fqu/view?usp=sharing.
* **Entorno Móvil:** Instalar el paquete `.apk` https://drive.google.com/file/d/13AsJ1_Ee9ioZ1sAPJcdE3XndU4w-BWuN/view?usp=sharing en un dispositivo o emulador Android (asegurándose de configurar la IP local del servidor en la misma red Wi-Fi).
