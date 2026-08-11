import { test, expect } from '@playwright/test';
import { CameraPage } from '../pages/CameraPage';

test.describe('Map Interaction', () => {

  test('user can interact with CCTV map markers', async ({ page }) => {

    const cameraPage = new CameraPage(page);

    await cameraPage.goto();

    await cameraPage.waitForMap();

    await expect(cameraPage.map).toBeVisible();

    await cameraPage.waitForMarkers();

    const markerCount =
      await cameraPage.getMarkerCount();

    expect(markerCount).toBeGreaterThan(0);

    await cameraPage.clickFirstMarker();

    await cameraPage.waitForPopup();

    await expect(cameraPage.cameraPopup)
      .toBeVisible();

  });

});