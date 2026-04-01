import { test as base, APIRequestContext, request } from '@playwright/test';

// TypeScript-тип, який описує, які кастомні (власні) фікстури ми додаємо або перевизначаємо.
// Це потрібно для того, щоб редактор коду знав, що `request` має тип `APIRequestContext`, та підказував код.
type Fixtures = {
  request: APIRequestContext;
};

/**
 * Фікстури (Fixtures) в Playwright дозволяють створювати ізольоване середовище для кожного тесту.
 * Вони встановлюють необхідний стан (наприклад, створюють APIRequestContext з базовим URL) 
 * перед виконанням тесту і автоматично очищають його після. Це робить тести більш стабільними та незалежними.
 * 
 * Детальніше в документації: https://playwright.dev/docs/test-fixtures
 */
export const test = base.extend<Fixtures>({
  request: async ({}, use) => {
    // 1. Етап налаштування (Setup): 
    // Створюємо новий контекст для HTTP-запитів із базовим URL (щоб не писати його повністю в тестах)
    // та failOnStatusCode: false (щоб тест не падав автоматично, якщо сервер поверне помилку типу 404 або 500).
    const req = await request.newContext({
      baseURL: process.env.PLATZI_BASEURL || 'https://api.escuelajs.co/',
      failOnStatusCode: false,
    });

    // 2. Передача фікстури в тест та виконання:
    // Функція use(req) передає створений об'єкт req у ваш тест, і тест починає виконуватися.
    // Усе, що написано після use() — виконається після завершення тесту (етап очищення).
    await use(req);
  },
});
