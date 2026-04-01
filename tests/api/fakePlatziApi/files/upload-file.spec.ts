import { test, expect, APIRequestContext } from '@playwright/test';

test.describe('Files API', { tag: ['@smoke'] }, () => {
  const baseUrl = 'https://api.escuelajs.co/api/v1';

  test('should upload a file', { tag: ['@post'] }, async ({ request }) => {
    // To upload a file via API using multipart/form-data:
    // 1. Use the 'multipart' option in the request
    // 2. Specify the field name (usually 'file')
    // 3. Provide the file data as a buffer, with name, mimeType
    // 4. The server will store the file and return metadata

    const fileBuffer = Buffer.from('This is test file content for API testing');
    const fileName = 'test-file.txt';

    const { data, response } = await userExecuteUploadRequest(
      request,
      `${baseUrl}/files/upload`,
      fileBuffer,
      fileName,
      'text/plain',
    );

    await test.step('Assertions', async () => {
      expect(response.status()).toBe(201); // Usually 201 for created resources

      expect(data).toHaveProperty('originalname', fileName);
      expect(data).toHaveProperty('filename');
      expect(data).toHaveProperty('location');

      expect(typeof data.filename).toBe('string');
      expect(data.location).toContain(data.filename);
    });
  });

  test(
    'should get an uploaded file',
    { tag: ['@get'] },
    async ({ request }) => {
      // First upload a file to get a filename
      const fileBuffer = Buffer.from('Content for retrieval test');
      const fileName = 'retrieve-test.txt';

      const uploadResponse = await userExecuteUploadRequest(
        request,
        `${baseUrl}/files/upload`,
        fileBuffer,
        fileName,
        'text/plain',
      );

      const uploadedFile = uploadResponse.data;

      // Now retrieve the file using the filename
      const { data: fileData, response: getResponse } =
        await userExecuteGetFileRequest(
          request,
          `${baseUrl}/files/${uploadedFile.filename}`,
        );

      await test.step('Assertions', async () => {
        expect(getResponse.status()).toBe(200);

        // The response should contain the file content
        // For text files, it should match what we uploaded
        expect(fileData).toBe('Content for retrieval test');
      });
    },
  );

  test(
    'should handle invalid file upload',
    { tag: ['@post'] },
    async ({ request }) => {
      // Test uploading without a file (empty multipart)
      const response = await request.post(`${baseUrl}/files/upload`, {
        multipart: {},
        failOnStatusCode: false,
      });

      await test.step('Assertions', async () => {
        // Should return an error status
        expect(response.status()).toBeGreaterThanOrEqual(400); // Client or server error
      });
    },
  );
});

async function userExecuteUploadRequest(
  request: APIRequestContext,
  url: string,
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string,
) {
  const response =
    await test.step(`User execute file upload request on endpoint ${url}`, async () => {
      const response = await request.post(url, {
        multipart: {
          file: {
            name: fileName,
            mimeType: mimeType,
            buffer: fileBuffer,
          },
        },
        failOnStatusCode: false,
      });
      const data = await response.json();

      return { data, response };
    });

  return response;
}

async function userExecuteGetFileRequest(
  request: APIRequestContext,
  url: string,
) {
  const response =
    await test.step(`User execute get file request on endpoint ${url}`, async () => {
      const response = await request.get(url, {
        failOnStatusCode: false,
      });
      // For file retrieval, the response might be binary or text
      // Assuming text for our test
      const data = await response.text();

      return { data, response };
    });

  return response;
}
