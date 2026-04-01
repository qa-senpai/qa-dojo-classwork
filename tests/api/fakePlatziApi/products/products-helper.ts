import test, { APIRequestContext } from '@playwright/test';

export async function userExecutePostRequest(
  request: APIRequestContext,
  url: string,
  productData: any,
) {
  const response =
    await test.step(`User execute post request on endpoint ${url}`, async () => {
      const response = await request.post(url, {
        data: productData,
        failOnStatusCode: false,
      });
      const data = await response.json();

      return { data, response };
    });

  return response;
}
