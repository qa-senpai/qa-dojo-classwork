import { test as base, APIRequestContext, request } from '@playwright/test';
import { ApiClient } from '../../../../app/api/ApiClient';

// TypeScript-тип, який описує, які кастомні (власні) фікстури ми додаємо або перевизначаємо.
// Це потрібно для того, щоб редактор коду знав, що `request` має тип `APIRequestContext`, та підказував код.
type Fixtures = {
  request: APIRequestContext;
  apiClient: ApiClient;
};

/**
 * Фікстури (Fixtures) в Playwright дозволяють створювати ізольоване середовище для кожного тесту.
 * Вони встановлюють необхідний стан (наприклад, створюють APIRequestContext з базовим URL)
 * перед виконанням тесту і автоматично очищають його після. Це робить тести більш стабільними та незалежними.
 *
 * Детальніше в документації: https://playwright.dev/docs/test-fixtures
 */
export const test = base.extend<Fixtures>({
  apiClient: async ({ request }, use) => {
    const apiClient = new ApiClient(request);

    await use(apiClient);
  },
});
