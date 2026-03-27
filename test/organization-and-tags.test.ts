import { describe, test, expect, beforeEach, afterEach, request, intercept } from 'usagi-test';

// 1. Standard describe block to group related tests
describe('👥 User Management API', () => {
  
  // 2. Lifecycle hooks (Setup & Teardown)
  beforeEach(() => {
    // Best Practice: Reset intercepts before every test so mocks don't leak into other tests!
    intercept.reset();
  });

  afterEach(() => {
    // Clean up code goes here if needed
  });

  // 3. Adding string tags like [SMOKE] to the test name for CLI filtering
  test('should fetch a list of users [SMOKE]', async () => {
    const res = await request().get('/users');
    
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('should fetch a single user by ID [SMOKE] [FAST]', async () => {
    const res = await request().get('/users/1');
    
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
  });

  // 4. Nested describe blocks for specific scenarios
  describe('Advanced Scenarios', () => {
    
    // 🌟 The Custom URL Test!
    test('should allow overriding the base URL per-request [EDGE-CASE]', async () => {
      // By passing a string into request(), it ignores the global Base URL 
      // and targets this specific URL instead! Perfect for testing 3rd party APIs.
      const res = await request('https://pokeapi.co/api/v2').get('/pokemon/pikachu');
      
      expect(res.status).toBe(200);
      expect(res.body.name).toBe('pikachu');
    });

    test('should return 404 for non-existent user [REGRESSION]', async () => {
      const res = await request().get('/users/999999');
      
      expect(res.status).toBe(404);
    });

    test('should handle mocked server outages gracefully [EDGE-CASE]', async () => {
      // Mocking a severe outage specifically for this test
      intercept.error('https://jsonplaceholder.typicode.com/users', 503, 'Service Unavailable');
      
      const res = await request().get('/users');
      
      expect(res.status).toBe(503);
      expect(res.body.message).toBe('Service Unavailable');
    });
    
  });
});
