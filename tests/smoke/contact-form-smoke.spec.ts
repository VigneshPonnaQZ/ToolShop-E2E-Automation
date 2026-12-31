import { test, expect } from "../fixtures/test-fixtures";
import { Header } from "../../components/Header";

test.describe("Contact Form Tests", () => {
  test("TC-CON-014: The contact form says what is missing @regression", async ({
    page,
    homePage,
    contactPage,
  }) => {
    await homePage.openHomePage();

    const header = new Header(page);
    await header.openContact();

    await contactPage.clickSend();
    await expect(contactPage.firstNameRequiredMessage).toContainText("First name is required");
    await expect(contactPage.messageRequiredMessage).toContainText("Message is required");

    await contactPage.fillFirstName("Anna");
    await expect(contactPage.firstNameError).toBeHidden();

    await contactPage.fillMessage("Where is my parcel?");
    await contactPage.clickSend();
    await expect(contactPage.messageRequiredMessage).toHaveText("Message must be minimal 50 characters");
  });
});
