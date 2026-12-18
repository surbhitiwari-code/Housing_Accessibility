import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../basePage.js";

export class PreferencesPage extends BasePage {

    private readonly preferencesLink: Locator;   
    private readonly systemSetupLink: Locator;

    constructor(page: Page) {
        super(page);        
        // Locators
        this.preferencesLink = page.locator('#topmenu_menu_0i');
        this.systemSetupLink = page.getByRole('button', { name: 'System Menu' });

    }   

    //functions

    async pageLoaded(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async selectPreferencesDisplay(): Promise<void> {
        console.log('Entering PreferencesPage.selectPreferencesDisplay');
        
        await this.page.waitForLoadState('domcontentloaded');
        await this.systemSetupLink.click();
        await this.preferencesLink.click();
        await this.page.waitForLoadState('domcontentloaded');

    }

}

