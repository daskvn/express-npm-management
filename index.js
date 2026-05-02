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