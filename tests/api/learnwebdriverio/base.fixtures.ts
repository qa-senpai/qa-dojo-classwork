/**
 * Файл базових фікстур для API тестів з кешуванням токена
 *
 * Цей файл розширює стандартні можливості Playwright, додаючи:
 * - Кастомну фікстуру `user` для передачі даних користувача в тести
 * - Кастомну фікстуру `request` з автоматичною аутентифікацією
 * - Кешування токена у файловій системі для уникнення зайвих запитів
 */

// Імпортуємо базові інструменти з Playwright
// `base` - базова функція test для розширення
// `apiRequest` - модуль для створення HTTP контекстів
import { test as base, request as apiRequest } from '@playwright/test';

// Імпортуємо функції для роботи з файлами (кешування токена)
import { writeFile, readFile } from 'fs/promises';

// Визначаємо тип для кастомних фікстур
// `user` - об'єкт з email та username користувача
type MyFixtures = {
  user: { email: string | undefined; username?: string | undefined };
};

// Створюємо розширений `test` з кастомними фікстурами
export const test = base.extend<MyFixtures>({
  // ФІКСТУРА 1: Дані користувача
  // За замовчуванням email та username не визначені
  // Тести можуть перевизначити ці значення через test.use({ user: {...} })
  user: { email: undefined, username: undefined },

  // ФІКСТУРА 2: Авторизований HTTP клієнт
  // Залежить від фікстури `user` та базового `request`
  request: async ({ request, user }, use) => {
    // Змінна для зберігання токена авторизації
    let token;

    // КРОК 1: Визначаємо шлях до файлу з кешованим токеном
    // Кожен користувач має свій файл токена (за email)
    const pathToAuth = `.auth/${user.email}.token`;

    // КРОК 2: Спроба прочитати токен з кешу (файлової системи)
    try {
      // Якщо файл існує - читаємо токен
      token = await readFile(pathToAuth, { encoding: 'utf-8' });
    } catch (error) {
      // Якщо файл не існує (перший запуск) - токен порожній
      token = '';
    }

    // КРОК 3: Якщо токен не знайдено в кеші - отримуємо новий
    if (token == '') {
      // КРОК 3.1: Спроба увійти з існуючими обліковими даними
      const response = await request.post(`/api/users/login`, {
        data: {
          user: {
            // Використовуємо email з фікстури або зі змінної середовища
            email: user.email || process.env.LEARNWEBDRIVERIO_EMAIL,
            password: process.env.LEARNWEBDRIVERIO_PASSWORD,
          },
        },
        // Не викидаємо помилку при невдалому логіні
        failOnStatusCode: false,
      });

      // КРОК 3.2: Перевіряємо результат логіну
      if (response.ok() != true) {
        // Якщо логін не вдався - реєструємо нового користувача
        const response = await request.post(`/api/users`, {
          data: {
            user: {
              // Використовуємо дані з фікстури або зі змінних середовища
              email: user.email || process.env.LEARNWEBDRIVERIO_EMAIL!,
              username: user.username || process.env.LEARNWEBDRIVERIO_USERNAME,
              password: process.env.LEARNWEBDRIVERIO_PASSWORD,
            },
          },
          // При реєстрації очікуємо успіх
          failOnStatusCode: true,
        });

        // Отримуємо токен з відповіді реєстрації
        const json = await response.json();
        token = json.user.token;
      } else {
        // Якщо логін успішний - отримуємо токен з відповіді
        const json = await response.json();
        token = json.user.token;
      }

      // КРОК 3.3: Зберігаємо токен у файл для наступних запусків
      // Це дозволяє уникнути повторної аутентифікації
      await writeFile(pathToAuth, token);
    }

    // КРОК 4: Створюємо новий HTTP контекст з токеном авторизації
    // Всі запити через цей контекст будуть автоматично авторизовані
    const req = await apiRequest.newContext({
      extraHTTPHeaders: {
        // Додаємо заголовок Authorization
        Authorization: `Token ${token}`,
      },
    });

    // КРОК 5: Передаємо авторизований контекст у тест
    // Тест отримає `request` з уже налаштованою авторизацією
    await use(req);
  },
});

// Експортуємо expect для використання в тестах
export { expect } from '@playwright/test';
