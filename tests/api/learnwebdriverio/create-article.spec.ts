import { test } from './base.fixtures';
import { faker } from '@faker-js/faker';

test.describe('151', () => {
  test.use({ user: { email: 'reader@gm.com', username: 'rest1231522' } });

  test(
    'create articles - should be created',
    { tag: ['@post', '@articles'] },
    async ({ request }) => {
      // Arrange

      // Act
      const response = await test.step('create article', async () => {
        const response = await request.post(`/api/articles`, {
          data: {
            article: {
              author: {},
              title: faker.company.buzzVerb(),
              description: faker.commerce.productDescription(),
              body: faker.commerce.productDescription(),
              tagList: [],
            },
          },
          failOnStatusCode: true,
        });

        return response;
      });

      // Assert
      // json = await response.json();
    },
  );

  test(
    '1create articles - should be created',
    { tag: ['@post', '@articles'] },
    async ({ request }) => {
      // Arrange

      // Act
      const response = await test.step('create article', async () => {
        const response = await request.post(`/api/articles`, {
          data: {
            article: {
              author: {},
              title: faker.company.buzzVerb(),
              description: faker.commerce.productDescription(),
              body: faker.commerce.productDescription(),
              tagList: [],
            },
          },
          failOnStatusCode: true,
        });

        return response;
      });

      // Assert
      // json = await response.json();
    },
  );
});

test.describe('test', () => {
  test.use({ user: { email: 'reader@gm.com', username: 'rest1231522' } });

  test(
    '2create articles - should be created',
    { tag: ['@post', '@articles'] },
    async ({ request }) => {
      // Arrange

      // Act
      const response = await test.step('create article', async () => {
        const response = await request.post(`/api/articles`, {
          data: {
            article: {
              author: {},
              title: faker.company.buzzVerb(),
              description: faker.commerce.productDescription(),
              body: faker.commerce.productDescription(),
              tagList: [],
            },
          },
          failOnStatusCode: true,
        });

        return response;
      });

      // Assert
      // json = await response.json();
    },
  );
});
