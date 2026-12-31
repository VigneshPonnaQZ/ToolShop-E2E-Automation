import { test, expect } from "../fixtures/test-fixtures";
import { Header } from "../../components/Header";
import { SearchBar } from "../../components/SearchBar";
import { ProductDetailPage } from "../../pages/ProductDetailPage";

test.describe("Cart Tests", () => {
  test("TC-PROD-063: Three pieces of the most expensive hammer in the cart @regression", async ({
    page,
    homePage,
    navigationPage,
    cartPage,
  }) => {
    await homePage.openHomePage();

    const searchBar = new SearchBar(page);
    await searchBar.fillSearchField("hammer");
    await searchBar.clickSearch();
    await expect(homePage.searchCaption).toHaveText("Searched for: hammer");

    await homePage.selectSortOption("price,desc");
    await expect(homePage.productHeading).toHaveText("Claw Hammer with Fiberglass Handle");

    await homePage.openProductByName("Claw Hammer with Fiberglass Handle");
    const productDetailPage = new ProductDetailPage(page);
    await productDetailPage.increaseQuantity();
    await productDetailPage.increaseQuantity();
    await expect(productDetailPage.quantityInput).toHaveValue("3");

    await productDetailPage.addProductToCart();
    await expect(productDetailPage.cartSuccessMessage).toHaveText("Product added to shopping cart.");
    await expect(navigationPage.header.cart2).toHaveText("3");

    const header = new Header(page);
    await header.openCart();
    await expect(cartPage.cartTotal).toHaveText("$60.42");
  });
});
