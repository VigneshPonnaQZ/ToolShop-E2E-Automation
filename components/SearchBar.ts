
import { type Locator, type Page } from "@playwright/test";

export class SearchBar {
  readonly searchInput: Locator;
  readonly searchCaption: Locator;
  readonly resetSearchButton: Locator;
  readonly searchButton: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByLabel("Search");
    this.searchCaption = page.getByTestId("search-caption");
    this.resetSearchButton = page.getByTestId("search-reset");
    this.searchButton = page.getByTestId("search-submit");
  }

  async searchProducts(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.page.keyboard.press("Enter");
  }

  async resetSearch(): Promise<void> {
    await this.resetSearchButton.click();
  }

  async fillSearchField(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
  }
}
