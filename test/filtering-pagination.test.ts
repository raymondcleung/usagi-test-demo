import { test, expect, request } from 'usagi-test';

test('🔍 Filtering & Query Params Demo', async () => {
  // Scenario: Find uncompleted tasks for User 1
  const res = await request()
    .as(null)
    .get('/todos?userId=1&completed=false');

  expect(res.status).toBe(200);
  
  // Assertions to ensure the filter worked
  expect(res.body.every((todo: any) => todo.userId === 1)).toBe(true);
  expect(res.body.every((todo: any) => todo.completed === false)).toBe(true);
});
