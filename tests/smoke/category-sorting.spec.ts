import { test, expect } from "../fixtures/test-fixtures";
import { Header } from "../../components/Header";

test.describe("Product Sorting", () => {
  test("TC-PROD-065: Cheapest product of a category @regression", async ({
    page,
    homePage,
  }) => {
    await homePage.openHomePage();

    const header = new Header(page);
    await header.openCategories();
    await header.openPowerTools();

    await expect(homePage.categoryHeading).toHaveText("Category: Power Tools");

    await homePage.selectSortOption('price,asc');

    await expect(homePage.firstProductHeading).toHaveText("Cordless Drill 12V");
  });
});
