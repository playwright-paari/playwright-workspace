import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test('1. GET a post', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/posts/1`);

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log(body);
  expect(body.id).toBe(1);
  expect(body.userId).toBe(1);
});

test('2. GET all users', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users`);

  expect(response.ok()).toBeTruthy();

  const users = await response.json();
  expect(users.length).toBe(10);
});

test('3. POST create a post', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/posts`, {
    data: {
      title: 'My title',
      body: 'My body',
      userId: 1,
    },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.title).toBe('My title');
  expect(body.id).toBe(101);
});

test('4. PUT update a post', async ({ request }) => {
  const response = await request.put(`${BASE_URL}/posts/1`, {
    data: { id: 1, title: 'Updated title', body: 'Updated body', userId: 1 },
  });

  expect(response.status()).toBe(200);
  expect((await response.json()).title).toBe('Updated title');
});

test('5. DELETE a post', async ({ request }) => {
  const response = await request.delete(`${BASE_URL}/posts/1`);

  expect(response.status()).toBe(200);
});

test('6. validate users', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/users`);
  expect(response.status()).toBe(200);

  const users = await response.json();

  // total count
  expect(users.length).toBe(10);

  // first user (index 0)
  expect(users[0].id).toBe(1);
  expect(users[0].name).toBe('Leanne Graham');
  expect(users[0].email).toBe('Sincere@april.biz');

  // nested fields
  expect(users[0].address.city).toBe('Gwenborough');
  expect(users[0].company.name).toBe('Romaguera-Crona');

  // last user
  expect(users[9].name).toBe('Clementina DuBuque');

  // print all ids and names
  for (const user of users) {
    console.log(user.id, user.name);
  }
});