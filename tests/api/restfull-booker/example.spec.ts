import { test, expect } from '@playwright/test';

test('should be status code 200', async ({ request }) => {
  const response = await request.get(
    'https://api.escuelajs.co/api/v1/products',
    {
      failOnStatusCode: true,
      timeout: 10_000,
    },
  );

  // await expect(response).toBeOK();
});

test('use params, status should be OK', async ({ request }) => {
  const response = await request.get('https://newsapi.org/v2/everything', {
    failOnStatusCode: true,
    timeout: 10_000,
    params: {
      apiKey: '32757ef57b6a450cbc1ede7e2247ba98',
      q: 'Iran',
      sortBy: 'popularity',
    },
  });
});

test('use tokein in header, status should be OK', async ({ request }) => {
  const response = await request.post(
    'https://restful-booker.herokuapp.com/booking',
    {
      failOnStatusCode: true,
      timeout: 10_000,
      data: {
        firstname: 'Jim',
        lastname: 'Brown',
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
          checkin: '2018-01-01',
          checkout: '2019-01-01',
        },
        additionalneeds: 'Breakfast',
      },
      headers: {
        Cookie: 'token=9030d30cec62180',
      },
    },
  );
});

//
