const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;
const apiUrl = process.env.API_URL || 'http://localhost:4000/api/productos';

app.use(cors());
app.use(express.json());

app.get('/', async (req, res) => {
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    res.json({
      servicio: 'tienda-web',
      conectadoA: apiUrl,
      catalogo: data
    });
  } catch (error) {
    res.status(500).json({ error: 'No se pudo conectar a catalogo-api' });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', servicio: 'tienda-web' });
});

app.listen(port, () => {
  console.log(`Tienda Web corriendo en puerto ${port}`);
});
