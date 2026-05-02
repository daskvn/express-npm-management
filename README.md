# Gestión de módulos npm con Express

## Descripción
Este proyecto reutiliza la actividad anterior desarrollada con Express e incorpora librerías instaladas con npm para ampliar la funcionalidad del servidor. El objetivo es demostrar cómo integrar paquetes externos dentro de un proyecto Node.js y Express.

## Tecnologías utilizadas
- Node.js
- Express
- CORS
- Morgan

## Objetivo de la actividad
En esta actividad se reutilizó el servidor creado previamente y se agregaron librerías externas para demostrar su funcionalidad y su aplicación en un proyecto real.

## Librerías utilizadas y su funcionalidad

### Express
Express es el framework utilizado para crear el servidor, definir rutas y organizar la aplicación de forma simple.

**Funcionalidad en el proyecto:**  
Permite crear las rutas `/` y `/saludo`, además de levantar el servidor en el puerto 3000.

**Caso de uso en un proyecto:**  
Puede utilizarse en una API para una plataforma de gestión de personal, donde el servidor entregue información de empleados, cargos o asistencia.

---

### CORS
CORS es un middleware basado en cabeceras HTTP que permite controlar qué orígenes pueden acceder a los recursos del servidor.

**Funcionalidad en el proyecto:**  
Permite que la API pueda ser consumida desde otro origen, por ejemplo desde un frontend separado del backend.

**Caso de uso en un proyecto:**  
Si una empresa tiene su frontend en una aplicación web y su backend en otro dominio o puerto, CORS permite que ambos sistemas se comuniquen correctamente y de forma controlada.

---

### Morgan
Morgan es un middleware que registra en consola las solicitudes HTTP realizadas al servidor, mostrando información útil para monitoreo y depuración.

**Funcionalidad en el proyecto:**  
Cada vez que se accede a una ruta, Morgan muestra en consola el método HTTP, la URL, el estado de respuesta y el tiempo de ejecución.

**Caso de uso en un proyecto:**  
En un sistema real sirve para revisar si las rutas están funcionando correctamente, detectar errores y monitorear el comportamiento del servidor durante el desarrollo.

## Código principal

```js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('Hola, esta es la ruta principal');
});

app.get('/saludo', (req, res) => {
  res.send('Hola, esta es una ruta opcional');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
```

## Explicación del código
Primero se importan las librerías necesarias: Express para crear el servidor, CORS para permitir acceso desde otros orígenes y Morgan para registrar solicitudes HTTP en consola.

Luego se crea la aplicación con `express()` y se configura el puerto 3000. Después se agregan los middleware con `app.use()`, lo que permite que se ejecuten antes de las rutas del servidor.

Finalmente, se definen dos rutas: la principal `/` y la ruta `/saludo`, que entregan mensajes de prueba para verificar el funcionamiento del servidor.

## Ejecución del proyecto
Una vez instaladas las dependencias, el proyecto se ejecuta desde la terminal con el script configurado en `package.json`.

## Rutas disponibles
- `/` → Muestra el mensaje principal.
- `/saludo` → Muestra un saludo opcional.

## Conclusión
El uso de npm permite integrar librerías que mejoran y amplían la funcionalidad de una aplicación Node.js. En este proyecto, CORS y Morgan permitieron añadir control de acceso y monitoreo del servidor, mostrando un uso práctico de paquetes externos en Express.