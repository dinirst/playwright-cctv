import { Page, Locator } from '@playwright/test';

export class CameraPage {
  readonly page: Page;
  readonly map: Locator;
  readonly cameraMarkers: Locator;
  readonly cameraPopup: Locator;

  constructor(page: Page) {
    this.page = page;

    this.map = page.locator('.leaflet-container');

    this.cameraMarkers = page.locator('.leaflet-marker-icon');

    this.cameraPopup = page.locator('.leaflet-popup');
  }

  async goto() {
    await this.page.goto('/sebaran-cctv');
  }

  async waitForMap() {
    await this.map.waitFor({
      state: 'visible',
    });
  }

  async waitForMarkers() {
    await this.cameraMarkers.first().waitFor({
      state: 'visible',
    });
  }

  async getMarkerCount() {
    return await this.cameraMarkers.count();
  }

  async clickFirstMarker() {
    await this.cameraMarkers.first().click();
  }

  async waitForPopup() {
    await this.cameraPopup
      .filter({ hasText: 'LABEL:' })
      .waitFor({
        state: 'visible',
      });
  }
}