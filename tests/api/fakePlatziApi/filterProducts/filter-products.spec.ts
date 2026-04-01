import { test, expect } from '@playwright/test';

/**
 * Цей файл демонструє використання параметризованих тестів (Parameterized Tests) в Playwright.
 * Замість того, щоб писати окремий тест для кожного фільтру (за назвою, ціною, категорією),
 * ми створюємо масив тестових даних і в циклі генеруємо тести.
 * Це робить код DRY (Don't Repeat Yourself) та полегшує додавання нових перевірок.
 *
 * Детальніше в документації: https://playwright.dev/docs/test-parameterize
 */

// Кожен об'єкт представляє окремий тестовий сценарій
const byTitle = {
  title: 'title', // Використовується в назві згенерованого тесту
  params: {
    title: 'Test Product1256', // Query-параметр, який буде додано до URL (?title=Test Product1256)
  },
  // Функція перевірки, специфічна для цього сценарію
  expect: async (actual: any) =>
    expect(actual).toHaveProperty('title', 'Test Product1256'),
};

const byPrice = {
  title: 'price',
  params: {
    price: '100',
  },
  expect: async (actual: any) => {
    expect(actual).toHaveProperty('price', 100);
  },
};

const byCategoryId = {
  title: 'categoryId',
  params: {
    categoryId: 768,
  },
  expect: async (actual: any) =>
    expect(actual).toHaveProperty('category.id', 768),
};

const byCategorySlug = {
  title: 'by Category Slug',
  params: {
    slug: '930',
  },
  expect: async (actual: any) =>
    expect(actual).toHaveProperty('category.slug', 'clothes'),
};

// Збираємо всі сценарії в один масив для перебору
const testData = [byTitle, byPrice, byCategoryId, byCategorySlug];

// Проходимось по кожному об'єкту з масиву testData
for (const { title, params, expect: customExpect } of testData) {
  // Динамічно створюємо тест, підставляючи title зі сценарію
  test(`filter product by ${title}`, { tag: ['@get'] }, async ({ request }) => {
    const response = await request.get(
      `https://api.escuelajs.co/api/v1/products/`,
      {
        failOnStatusCode: true, // Тест впаде, якщо статус відповіді не 2xx або 3xx
        params: params, // Передаємо query-параметри зі сценарію
      },
    );

    const json = await response.json();

    // Викликаємо функцію перевірки, яку ми визначили для цього конкретного сценарію.
    // Передаємо туди перший елемент з масиву відповіді json[0]
    await customExpect(json[0]);
  });
}
