import { Page } from "playwright-core";


export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }
}
