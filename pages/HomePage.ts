import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly map: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchInput = page.getByPlaceholder(
      'Cari lokasi: Kelurahan, Kecamatan, Kota'
    );

    this.map = page.locator('.leaflet-container');
  }

  async goto() {
    await this.page.goto('/sebaran-cctv');
  }

  async searchLocation(location: string) {
    await this.searchInput.fill(location);
    await this.searchInput.press('Enter');
  }

  async waitForMap() {
    await this.map.waitFor({
      state: 'visible',
    });
  }
}