
import { type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { ProductCard } from "../components/ProductCard";
import { SearchBar } from "../components/SearchBar";
import { Pagination } from "../components/Pagination";

export class ChatPage extends BasePage {
  private readonly productCard: ProductCard;
  private readonly searchBar: SearchBar;
  private readonly pagination: Pagination;

  constructor(page: Page) {
    super(page);
    this.productCard = new ProductCard(page);
    this.searchBar = new SearchBar(page);
    this.pagination = new Pagination(page);
  }

  readonly openChatButton = this.page.getByTestId("chat-toggle");
  readonly closeChatButton = this.page.getByTestId("chat-close");
  readonly greeting = this.page.getByText("Hi! How can I help you today?");
  readonly chatOptions = this.page.locator(".action-btn");
  readonly chatWindowTitle = this.page.getByText("Chat Assistant", { exact: true });

  async openChat(): Promise<void> {
    await this.openChatButton.click();
  }

  async closeChat(): Promise<void> {
    await this.closeChatButton.click();
  }
}
