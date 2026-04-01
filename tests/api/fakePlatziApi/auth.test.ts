import { test, expect, request } from '@playwright/test';
import { appendFile, readFile } from 'fs/promises';

test('should be status code 200', async ({ request }) => {
  const response = await request.post(
    'https://api.escuelajs.co/api/v1/auth/login',
    {
      failOnStatusCode: true,
      data: {
        email: 'john@mail.com',
        password: 'changeme',
      },
      timeout: 10_000,
    },
  );

  const responseJson = await response.json();

  const token = responseJson.access_token;
  expect(token).toBeDefined();

  await appendFile('.token', token);
});

// AAA
// Arrange Act Assert

test('name', async ({ request }) => {
  // Arrange
  // Act
  // Assert

  const [firstNumber] = [0, 1, 2, 3];
  // firstNumber  will be 0

  const products = [
    {
      slug: '12451',
      id: 1241,
      price: 1241,
      //
    },
    {
      slug: '12451',
      id: 1241,
      price: 1241,
      //
    },
    {
      slug: '12451',
      id: 1241,
      price: 1241,
      name: 'name1241',
      //
    },
  ];

  for (const product of products) {
    expect(product).toEqual(
      expect.objectContaining({
        slug: expect.any(String),
        id: expect.any(Number),
        price: expect.any(Number),
      }),
    );

    expect(product).not.toHaveProperty('name');
  }
});

test('get profile - status should be ok', async ({ request }) => {
  // Arrange
  const token = await readFile('.token', { encoding: 'utf8' });
  expect(token).toBeDefined();

  // Act
  const response = await request.get(
    'https://api.escuelajs.co/api/v1/auth/profile',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  // Assert
  const responseJson = await response.json();

  // перевірка що властивість існує
  expect(responseJson).toHaveProperty('id');
  expect(responseJson).toHaveProperty('email');
  expect(responseJson).toHaveProperty('password');
  expect(responseJson).toHaveProperty('name');
  expect(responseJson).toHaveProperty('role');
  expect(responseJson).toHaveProperty('avatar');

  // з перевіркою типу властивості
  expect(responseJson).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      email: expect.any(String),
      password: expect.any(String),
      name: expect.any(String),
      role: expect.any(String),
      avatar: expect.any(String),
    }),
  );

  // з перевіркою значень
  expect(responseJson).toMatchObject({
    id: 1,
    email: 'john@mail.com',
    password: 'changeme',
    name: 'Jhon',
    role: 'customer',
  });
});

/*
GET https://api.escuelajs.co/api/v1/auth/profile
Authorization: Bearer {your_access_token}

{
  "id": 1,
  "email": "john@mail.com",
  "password": "changeme",
  "name": "Jhon",
  "role": "customer",
  "avatar": "https://api.lorem.space/image/face?w=640&h=480&r=867"
}
*/
