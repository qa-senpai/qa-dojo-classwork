import { test, expect } from './base.fixtures';
import { Article, Settings, User } from './types/index';

test(
  'register new user - should return api token',
  { tag: ['@post', '@users'] },
  async ({ request }) => {
    const suffix = Math.floor(Math.random() * 10_000);
    const response = await request.post(`/api/users`, {
      data: {
        user: {
          email: `test${suffix}@gm.com`,
          password: process.env.LEARNWEBDRIVERIO_PASSWORD,
          username: 'test' + suffix,
        },
      },
      failOnStatusCode: true,
    });

    const json = await response.json();
    const token = json.user.token;

    expect(token).toBeDefined();
  },
);

test(
  'logins as existing user - should return api token',
  { tag: ['@post', '@users'] },
  async ({ request }) => {
    const response = await request.post(`/api/users/login`, {
      data: {
        user: {
          email: 'psp@gm.com',
          password: process.env.LEARNWEBDRIVERIO_PASSWORD,
        },
      },
      failOnStatusCode: true,
    });

    const json = await response.json();
    const token = json.user.token;

    expect(token).toBeDefined();
  },
);
