const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./server');

test('tienda-web endpoints', async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const realFetch = global.fetch;

  try {
    const resHealth = await realFetch(`http://127.0.0.1:${port}/health`);
    assert.equal(resHealth.status, 200);
    const health = await resHealth.json();
    assert.equal(health.status, 'OK');

    global.fetch = async (url) => {
      if (String(url).includes('/api/productos')) {
        return { json: async () => [{ id: 1, nombre: 'Servidor Cloud', precio: 150 }] };
      }
      return realFetch(url);
    };
    const resOk = await realFetch(`http://127.0.0.1:${port}/`);
    assert.equal(resOk.status, 200);
    const bodyOk = await resOk.json();
    assert.equal(bodyOk.catalogo.length, 1);

    global.fetch = async (url) => {
      if (String(url).includes('/api/productos')) {
        throw new Error('offline');
      }
      return realFetch(url);
    };
    const resErr = await realFetch(`http://127.0.0.1:${port}/`);
    assert.equal(resErr.status, 500);
  } finally {
    global.fetch = realFetch;
    server.close();
  }
});
