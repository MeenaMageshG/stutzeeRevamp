import { test, expect } from '@playwright/test';
import { login } from '../utils/login';

test.describe('Login - Positive Test Case', () => {

  test('TC001 - Login with valid credentials successfully', async ({ page }) => {
    await login(page, 'admin@stutzee.com', '123456789');
    await page.waitForLoadState('networkidle');
  });

});