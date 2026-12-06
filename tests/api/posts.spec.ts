import { test, expect } from '@playwright/test';

test.describe('API JSONPlaceholder - /posts', () => {
  test('CT09 - GET deve listar 100 posts', async ({ request }) => {
    const res = await request.get('/posts');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveLength(100);
  });

  test('CT10 - GET por id deve retornar o contrato esperado', async ({ request }) => {
    const res = await request.get('/posts/1');
    expect(res.ok()).toBeTruthy();
    const post = await res.json();
    expect(post).toEqual(
      expect.objectContaining({
        id: 1,
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      }),
    );
  });

  test('CT11 - POST deve criar um post', async ({ request }) => {
    const novo = { title: 'Teste QA', body: 'Criado via Playwright', userId: 1 };
    const res = await request.post('/posts', { data: novo });
    expect(res.status()).toBe(201);
    expect(await res.json()).toMatchObject(novo);
  });

  test('CT12 - PUT deve atualizar um post', async ({ request }) => {
    const res = await request.put('/posts/1', { data: { id: 1, title: 'Atualizado', body: 'x', userId: 1 } });
    expect(res.status()).toBe(200);
    expect((await res.json()).title).toBe('Atualizado');
  });

  test('CT13 - DELETE deve remover um post', async ({ request }) => {
    const res = await request.delete('/posts/1');
    expect(res.status()).toBe(200);
  });

  test('CT14 - GET de recurso inexistente deve retornar 404', async ({ request }) => {
    const res = await request.get('/posts/99999');
    expect(res.status()).toBe(404);
  });
});
