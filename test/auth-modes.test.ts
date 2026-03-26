import { test, expect, request, intercept } from 'usagi-test';

test('🔑 Authentication Strategy Demo', async () => {
  // Mocking the secure endpoints so they return 200
  intercept.get('https://jsonplaceholder.typicode.com/secure-data', () => ({ authenticated: true }));
  intercept.get('https://jsonplaceholder.typicode.com/admin/config', () => ({ role: 'admin' }));

  // 1. Bearer Token (Default)
  const bearer = await request()
    .as('my-secret-jwt')
    .get('/secure-data');
  expect(bearer.status).toBe(200);
  
  // 2. Basic Auth
  const basic = await request()
    .as('admin:password123', { type: 'Basic' })
    .get('/admin/config');
  expect(basic.status).toBe(200);

  // 3. Public Request (Using a real JSONPlaceholder path)
  const publicReq = await request()
    .as(null)
    .get('/posts/1');

  expect(publicReq.status).toBe(200);
  expect(publicReq.body.id).toBe(1);
});
