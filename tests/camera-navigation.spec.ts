import { test, expect } from '@playwright/test';
import { CameraPage } from '../pages/CameraPage';

test.describe('Camera Navigation', () => {

  test('user can open a CCTV camera from the map', async ({ page }) => {

    const cameraPage = new CameraPage(page);

    await cameraPage.goto();

    await cameraPage.waitForMap();

    await cameraPage.waitForMarkers();

    const markerCount =
      await cameraPage.getMarkerCount();

    expect(markerCount).toBeGreaterThan(0);

    await cameraPage.clickFirstMarker();

    await cameraPage.waitForPopup();

    await expect(cameraPage.cameraPopup)
      .toBeVisible();

    await expect(cameraPage.cameraPopup)
      .toContainText(/LABEL:/i);

    await expect(cameraPage.cameraPopup)
      .toContainText(/LOKASI:/i);

  });

});