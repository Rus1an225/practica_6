const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

async function mockLoginSuccess(page) {
  await page.route('**/api/login', (route) =>
    route.fulfill({
      status: 200,
      json: { token: 'fake-jwt-1', user: { id: 1, name: 'Student' } },
    })
  );
}

async function mockLoginError(page) {
  await page.route('**/api/login', (route) =>
    route.fulfill({ status: 401, json: { error: 'Invalid credentials' } })
  );
}

test('Успешный вход → редирект на /books.html', async ({ page }) => {
  await mockLoginSuccess(page);
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await loginPage.fill({ email: 'student@test.com', password: 'secret' });
  await loginPage.submitForm();

  await expect(page).toHaveURL(/\/books\.html$/);
});

test('Неверные данные → сообщение об ошибке', async ({ page }) => {
  await mockLoginError(page);
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await loginPage.fill({ email: 'student@test.com', password: 'wrong' });
  await loginPage.submitForm();

  await expect(loginPage.error).toBeVisible();
  await expect(loginPage.error).toHaveText('Неверный email или пароль');
});
