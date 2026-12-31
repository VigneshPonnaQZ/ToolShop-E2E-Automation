import { test, expect } from "../fixtures/test-fixtures";
import { ProductDetailPage } from "../../pages/ProductDetailPage";

test.describe("Product Availability Tests", () => {
  test("TC-PROD-062: Verify an out-of-stock product cannot be ordered @regression", async ({
    homePage,
    page,
  }) => {
    await homePage.openHomePage();
    await homePage.openProductByName("Long Nose Pliers");

    const productDetailPage = new ProductDetailPage(page);

    await expect(productDetailPage.outOfStockMessage).toHaveText("Out of stock");
    await expect(productDetailPage.addToCartButton).toBeDisabled();
  });
});
