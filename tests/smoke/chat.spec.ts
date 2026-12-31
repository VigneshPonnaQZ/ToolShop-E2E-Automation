import { test, expect } from "../fixtures/test-fixtures";

test.describe("Chat", () => {
  test("TC-PROD-062: Verify chat says hello @regression", async ({
    homePage,
    chatPage,
  }) => {
    await homePage.openHomePage();
    await chatPage.openChat();
    await expect(chatPage.greeting).toContainText("Hi! How can I help you today?");
    await expect(chatPage.chatOptions).toHaveCount(4);
    await chatPage.closeChat();
    await expect(chatPage.chatWindowTitle).toBeHidden();
  });
});
