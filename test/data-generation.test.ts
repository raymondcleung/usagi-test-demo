import { test, expect, request, faker } from 'usagi-test';

test('🎲 Realistic Data Generation with Faker', async () => {
  const newUser = {
    name: faker.person.fullName(),
    email: faker.internet.email(),
    bio: faker.lorem.sentence(),
    address: {
      city: faker.location.city(),
      zip: faker.location.zipCode()
    }
  };

  const res = await request().post('/users').send(newUser);
  
  expect(res.status).toBe(201);
  expect(res.body.name).toBe(newUser.name);
});
