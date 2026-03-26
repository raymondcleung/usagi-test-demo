import { test, expect, request, intercept } from 'usagi-test';

test('🛡️ Advanced Interceptor Superpowers', async () => {
  // Mock a slow response (500ms delay)
  intercept.get('https://api.external.com/data', async () => {
    return { 
      data: { slow: true },
      wait: 500 
    };
  });

  // Mock a specific error status
  intercept.error('https://legacy-system.com/api', 503, 'Maintenance Mode');

  const slowRes = await request().get('https://api.external.com/data');
  const errorRes = await request().get('https://legacy-system.com/api');

  expect(slowRes.body.slow).toBe(true);
  expect(errorRes.status).toBe(503);
  expect(errorRes.body.message).toBe('Maintenance Mode');
});
