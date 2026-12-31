import { test, expect } from "../fixtures/test-fixtures";

test.describe("Product Tests", () => {
  test("TC-PROD-062: From one product to a related product @regression", async ({
    homePage,
    productDetailPage,
  }) => {
    await homePage.openHomePage();
    await homePage.openProductByName("Combination Pliers");
    await productDetailPage.openRelatedProduct("Bolt Cutters");

    await expect(homePage.productNames).toHaveText("Bolt Cutters");
    await expect(productDetailPage.productPrice2).toHaveText("$48.41");
    await expect(productDetailPage.relatedProductName("Combination Pliers")).toHaveText("Combination Pliers");
  });
});
