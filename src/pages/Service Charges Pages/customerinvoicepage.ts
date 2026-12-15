import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../BasePage.js";

export class CustomerInvoicePage extends BasePage {

    private readonly pageTitles: Locator;

    constructor(page: Page) {
        super(page);

        // Locators
        this.pageTitles = page.locator("title");
    }

    //functions

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    
}