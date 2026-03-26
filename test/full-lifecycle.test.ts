import { test, expect, request } from 'usagi-test';

test('♻️ Resource Lifecycle: Create -> Update -> Delete', async () => {
  // 1. CREATE
  const create = await request().as(null).post('/posts').send({
    title: 'Usagi Test',
    body: 'Framework Demo',
    userId: 1
  });
  expect(create.status).toBe(201);
  const newId = create.body.id; // Usually 101 in JSONPlaceholder

  // 2. UPDATE (PUT)
  const update = await request().as(null).put(`/posts/1`).send({
    id: 1,
    title: 'Updated Title',
    body: 'Updated Content',
    userId: 1
  });
  expect(update.status).toBe(200);
  expect(update.body.title).toBe('Updated Title');

  // 3. DELETE
  const del = await request().as(null).delete(`/posts/1`);
  expect(del.status).toBe(200);
});
