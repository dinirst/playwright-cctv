import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { testData } from '../test-data/test-data';

test.describe('Search Location', () => {

  test('user can search for a location', async ({ page }) => {

    const homePage = new HomePage(page);

    await homePage.goto();

    await homePage.waitForMap();

    await expect(homePage.searchInput).toBeVisible();

    await homePage.searchLocation(
      testData.locations.valid
    );

    await expect(homePage.searchInput)
      .toHaveValue(testData.locations.valid);

  });

});