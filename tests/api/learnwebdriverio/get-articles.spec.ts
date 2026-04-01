import { getIdFromUrl } from '../../../helpers/urlHelper';
import { expect, test } from './base.fixtures';
import z from 'zod';

const articlesSchema = z.object({
  articles: z.array(
    z.object({
      slug: z.string(),
      title: z.string(),
      description: z.string(),
      body: z.string(),
    }),
  ),
});

// test.use({ user: { email: 'test241@gm.com' } });
test(
  'get articles with pagination - should return valid articles',
  { tag: ['@get', '@articles', '@pagination', '@category-visible'] },
  async ({ request }) => {
    const response = await request.get(`/api/articles`, {
      params: {
        offset: 0,
        limit: 10,
      },
      failOnStatusCode: true,
    });

    const json = await response.json();

    const { success, error } = articlesSchema.safeParse(json);
    expect(success, { message: error?.message }).toBeTruthy();
  },
);

test(
  'get articles with pagination - should return valid articles',
  { tag: ['@get', '@articles', '@pagination', '@category-visible'] },
  async ({ request }) => {
    const response = await request.get(`/api/articles`, {
      params: {
        offset: 0,
        limit: 10,
      },
      failOnStatusCode: true,
    });

    const json = {
      url: 'https://asfdasfasfafa.asfasfasf.com/id/1121151/asuhfuaybs',
    };

    const id = getIdFromUrl(json.url);

    const { success, error } = articlesSchema.safeParse(json);
    expect(success, { message: error?.message }).toBeTruthy();
  },
);
