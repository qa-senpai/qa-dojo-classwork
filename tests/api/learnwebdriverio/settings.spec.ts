import test, { APIResponse, expect } from '@playwright/test';
import z from 'zod';

export const userSchema = z.object({
  email: z.email(),
  username: z.string().min(1),
  bio: z.string().nullable(),
  image: z.string().nullable(),
  token: z.string().min(1),
});

export const userResponseSchema = z.object({
  user: userSchema,
});

export type UserResponseSchema = z.infer<typeof userResponseSchema>;

test(
  'should return current authorized user with valid response schema',
  { tag: ['@smoke', '@get-user', '@schema'] },
  async ({ authRequest, user }) => {
    const response: APIResponse = await authRequest.get('/api/user');

    expect(response.status()).toBe(200);

    const json = await response.json();
    const { success, data, error } = userResponseSchema.safeParse(json);

    expect(success, { message: error?.message }).toBeTruthy();
  },
);
