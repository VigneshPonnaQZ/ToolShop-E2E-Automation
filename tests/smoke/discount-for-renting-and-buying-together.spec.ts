import { test, expect } from "../fixtures/test-fixtures";
import { Header } from "../../components/Header";
import { ProductDetailPage } from "../../pages/ProductDetailPage";
import { CartPage } from "../../pages/CartPage";

test.describe("Cart Tests", () => {
  test("TC-PROD-062: Verify discount for renting and buying together @regression", async ({
    page,
    homePage,
    rentalsPage,
  }) => {
    const header = new Header(page);
    const productDetailPage = new ProductDetailPage(page);
    const cartPage = new CartPage(page);

    await homePage.openHomePage();
    await header.openCategories();
    await header.openRentals();
    await expect(rentalsPage.rentalsHeading).toHaveText("Rentals");
    await rentalsPage.openProduct("Excavator");
    await productDetailPage.addProductToCart();
    await productDetailPage.verifyCartCount("1");
    await header.navigateToHome();
    await homePage.openProductByName("Combination Pliers");
    await productDetailPage.addProductToCart();
    await productDetailPage.verifyCartCount("2");
    await productDetailPage.openCart();
    await expect(cartPage.discountAmount).toHaveText("- $22.60");
    await expect(cartPage.discountLabel).toHaveText("Discount (15%)");
    await expect(cartPage.cartTotal).toHaveText("$128.05");
    await cartPage.removeProductByName("Excavator");
    await expect(cartPage.discountLabel2).toBeHidden();
    await expect(cartPage.cartTotal).toHaveText("$14.15");
  });
});
