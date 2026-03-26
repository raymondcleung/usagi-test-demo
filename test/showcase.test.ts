import { test, expect, request, intercept, retry } from 'usagi-test';

test('🚀 The Usagi-Test Power Demo (JSONPlaceholder)', async () => {
  // 🛡️ MOCK: Intercept a 3rd-party service (e.g., Stripe)
  intercept.post('https://api.stripe.com/v1/charges', async () => {
    return { id: 'ch_mock_123', status: 'succeeded' };
  });

  // 👤 FETCH: Get a real user from the API
  const users = await request().get('/users');
  expect(users.status).toBe(200);
  const userId = users.body[0].id; // Let's use the first user

  // 🎭 IDENTITY: Fetch posts for this user
  // JSONPlaceholder is great because it won't 403 even if we send a dummy token
  const posts = await request()
    .as('mock-session-token') 
    .get(`/posts?userId=${userId}`);
  
  expect(posts.status).toBe(200);
  expect(Array.isArray(posts.body)).toBe(true);
  expect(posts.body[0].userId).toBe(userId);

  // 🔄 RESILIENCE: Test a potentially slow endpoint with retry
  await retry(async () => {
    const res = await request().get('/albums/1');
    expect(res.status).toBe(200);
  }, { retries: 2 });
});
