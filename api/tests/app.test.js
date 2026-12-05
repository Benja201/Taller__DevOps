const request = require('supertest');
const app = require('../src/app');

describe('API de tareas', () => {
  test('GET /health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('POST crea una tarea', async () => {
    const res = await request(app).post('/api/tareas').send({ titulo: 'Estudiar' });
    expect(res.status).toBe(201);
    expect(res.body.titulo).toBe('Estudiar');
  });

  test('POST sin titulo devuelve 400', async () => {
    const res = await request(app).post('/api/tareas').send({});
    expect(res.status).toBe(400);
  });

  test('GET lista las tareas', async () => {
    const res = await request(app).get('/api/tareas');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('DELETE elimina una tarea', async () => {
    const creada = await request(app).post('/api/tareas').send({ titulo: 'Borrar' });
    const res = await request(app).delete(`/api/tareas/${creada.body.id}`);
    expect(res.status).toBe(204);
  });

  test('DELETE de una tarea inexistente devuelve 404', async () => {
    const res = await request(app).delete('/api/tareas/9999');
    expect(res.status).toBe(404);
  });
});
