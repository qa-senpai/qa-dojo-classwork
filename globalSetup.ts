// faker — генерація випадкових даних (назви статей, описи тощо)
import { faker } from '@faker-js/faker';
// FullConfig — тип конфігурації Playwright, передається автоматично
// req — HTTP-клієнт Playwright для API запитів (в globalSetup фікстури недоступні)
import { FullConfig, request as req } from '@playwright/test';
// writeFile — для збереження токена у файл
import { writeFile } from 'fs/promises';

// Список додаткових користувачів, яких потрібно створити для тестів
const users = ['Admin', 'Superuser', 'Reader'];

/**
 * globalSetup — виконується ОДИН РАЗ перед усіма тестами.
 * Підготовлює середовище: аутентифікація, створення тестових даних та користувачів.
 */
async function globalSetup(config: FullConfig) {
  console.log('=== running global setup ===');

  // Якщо запуск локальний — пропускаємо setup.
  // Корисно коли дані вже є в локальній базі.
  if (process.env.IS_LOCAL === 'true') {
    return;
  }

  let token;
  // Шлях до файлу з кешованим токеном
  const pathToAuth = `.auth/${process.env.LEARNWEBDRIVERIO_EMAIL}.token`;
  // Створюємо HTTP-контекст вручну (baseURL з конфігу тут не працює)
  const request = await req.newContext();

  // КРОК 1: Спроба залогінити основного користувача
  const response = await request.post(
    `${process.env.LEARNWEBDRIVERIO_BASEURL}/api/users/login`,
    {
      data: {
        user: {
          email: process.env.LEARNWEBDRIVERIO_EMAIL,
          password: process.env.LEARNWEBDRIVERIO_PASSWORD,
        },
      },
      // Не кидаємо помилку якщо логін не вдався — обробимо нижче
      failOnStatusCode: false,
    },
  );

  // КРОК 2: Якщо логін не вдався — реєструємо нового користувача
  if (response.ok() != true) {
    const response = await request.post(
      `${process.env.LEARNWEBDRIVERIO_BASEURL}/api/users`,
      {
        data: {
          user: {
            email: process.env.LEARNWEBDRIVERIO_EMAIL,
            username: process.env.LEARNWEBDRIVERIO_PASSWORD,
            password: process.env.LEARNWEBDRIVERIO_PASSWORD,
          },
        },
        // При реєстрації очікуємо успіх
        failOnStatusCode: true,
      },
    );

    const json = await response.json();
    token = json.user.token;
  } else {
    // Логін успішний — забираємо токен з відповіді
    const json = await response.json();
    token = json.user.token;
  }

  // КРОК 3: Зберігаємо токен у файл для використання у тестах
  await writeFile(pathToAuth, token);

  // КРОК 4: Створюємо 10 тестових статей з випадковими даними
  for (let i = 0; i <= 9; i++) {
    const title = faker.company.buzzVerb();
    await request.post(`${process.env.LEARNWEBDRIVERIO_BASEURL}/api/articles`, {
      headers: {
        // Додаємо авторизацію вручну (це не фікстура, а окремий контекст)
        Authorization: `Token ${token}`,
      },
      data: {
        article: {
          author: {},
          title: title,
          description: faker.commerce.productDescription(),
          body: faker.commerce.productDescription(),
          tagList: [],
        },
      },
      failOnStatusCode: true,
    });

    console.log(title);
  }

  // КРОК 5: Реєструємо додаткових користувачів (Admin, Superuser, Reader)
  // Пароль для всіх однаковий — зі змінної середовища
  for (const user of users) {
    await request.post(`${process.env.LEARNWEBDRIVERIO_BASEURL}/api/users`, {
      data: {
        user: {
          email: `${user}@gm.com`,
          password: process.env.LEARNWEBDRIVERIO_PASSWORD,
          username: user,
        },
      },
      failOnStatusCode: true,
    });
  }

  console.log('=== finishing global setup ===');
}

export default globalSetup;
