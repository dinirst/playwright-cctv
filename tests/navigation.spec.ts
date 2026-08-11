import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Navigation', () => {

  test('user can access CCTV distribution page', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.goto();

    await expect(page).toHaveURL(
      /sebaran-cctv/
    );

    await homePage.waitForMap();

    await expect(homePage.map).toBeVisible();

  });

});