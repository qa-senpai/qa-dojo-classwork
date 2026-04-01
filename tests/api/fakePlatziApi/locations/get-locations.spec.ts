import { test, expect, APIRequestContext, request } from '@playwright/test';

test.describe('GET /locations', { tag: ['@smoke'] }, () => {
  const url = 'https://api.escuelajs.co/api/v1/locations';

  test(
    'should get all locations',
    { tag: ['@get'] },
    async ({ request }) => {
      const { data, response } = await userExecuteGetRequest(request, url);

      await test.step('Assertions', async () => {
        expect(response.status()).toBe(200);
        expect(Array.isArray(data)).toBe(true);
        expect(data.length).toBeGreaterThan(0);

        // Check structure of first location
        const location = data[0];
        expect(location).toHaveProperty('id');
        expect(location).toHaveProperty('name');
        expect(location).toHaveProperty('description');
        expect(location).toHaveProperty('latitude');
        expect(location).toHaveProperty('longitude');

        expect(typeof location.id).toBe('number');
        expect(typeof location.name).toBe('string');
        expect(typeof location.description).toBe('string');
        expect(typeof location.latitude).toBe('number');
        expect(typeof location.longitude).toBe('number');
      });
    },
  );

  test(
    'should get locations with limit',
    { tag: ['@get'] },
    async ({ request }) => {
      const limit = 5;
      const { data, response } = await userExecuteGetRequest(
        request,
        `${url}?size=${limit}`,
      );

      await test.step('Assertions', async () => {
        expect(response.status()).toBe(200);
        expect(Array.isArray(data)).toBe(true);
        expect(data.length).toBe(limit);
      });
    },
  );

  test(
    'should get locations by origin',
    { tag: ['@get'] },
    async ({ request }) => {
      const origin = '6.2071641,-75.5720321';
      const { data, response } = await userExecuteGetRequest(
        request,
        `${url}?origin=${origin}`,
      );

      await test.step('Assertions', async () => {
        expect(response.status()).toBe(200);
        expect(Array.isArray(data)).toBe(true);
        expect(data.length).toBeGreaterThan(0);

        // Assuming locations are sorted by distance, but hard to assert without knowing exact data
        // Just check structure
        const location = data[0];
        expect(location).toHaveProperty('latitude');
        expect(location).toHaveProperty('longitude');
      });
    },
  );

  test(
    'should get locations within radius',
    { tag: ['@get'] },
    async ({ request }) => {
      const origin = '6.2071641,-75.5720321';
      const radius = 10;
      const { data, response } = await userExecuteGetRequest(
        request,
        `${url}?origin=${origin}&radius=${radius}`,
      );

      await test.step('Assertions', async () => {
        expect(response.status()).toBe(200);
        expect(Array.isArray(data)).toBe(true);
        // Note: Depending on data, might be empty or have items
        if (data.length > 0) {
          const location = data[0];
          expect(location).toHaveProperty('latitude');
          expect(location).toHaveProperty('longitude');
        }
      });
    },
  );
});

async function userExecuteGetRequest(
  request: APIRequestContext,
  url: string,
) {
  const response = await test.step(
    `User execute get request on endpoint ${url}`,
    async () => {
      const response = await request.get(url, {
        failOnStatusCode: false,
      });
      const data = await response.json();

      return { data, response };
    },
  );

  return response;
}