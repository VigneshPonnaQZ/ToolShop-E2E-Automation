import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class RentalsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  productHeading(productName: string): Locator {
    return this.page.getByRole("heading", { name: productName });
  }

  readonly rentalsHeading = this.page.getByTestId("page-title");

  async openProduct(productName: string): Promise<void> {
    await this.productHeading(productName).click();
  }
}
