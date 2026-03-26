import { test, expect, request } from 'usagi-test';

test('🔗 Relational Data: Fetching Nested Comments', async () => {
  const postId = 1;
  
  // Usagi handles the path building cleanly
  const res = await request()
    .as(null)
    .get(`/posts/${postId}/comments`);

  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
  
  // Verify that every comment returned actually belongs to our post
  res.body.forEach((comment: any) => {
    expect(comment.postId).toBe(postId);
    expect(comment.email).toBeDefined();
  });
});
