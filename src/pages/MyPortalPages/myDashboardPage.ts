import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../basePage.js";
import { log } from "console";
import { MenusPage } from "../CommonPages/menuPages.js";


export class MyDashboardPage extends BasePage {

    private readonly menupage: MenusPage; 

    constructor(page: Page) {
        super(page);    
        this.menupage = new MenusPage(page);
        // Locators
        //this.pageTitles = page.locator("title");        
    }

    //functions

    async getMyDashboardMenu(): Promise<void> {
        log('Entering MyDashboardPage.getMyDashboardMenu');

        await this.menupage.selectMyPortal();
        await this.menupage.selectMyDashboard();
        await this.page.waitForLoadState('domcontentloaded');

        console.log('My Dashboard page Accessibility Test check');
    }
    

}