import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../basePage.js";
import { log } from "console";
import { MenusPage } from "../CommonPages/menuPages.js";

export class View360Page extends BasePage {

    private readonly personRefEdit: Locator;  
    private readonly searchButton: Locator; 
    private readonly clientDetailsLink: Locator;
    private readonly menupage: MenusPage;
    
    constructor(page: Page) {
        super(page);    

        // Locators
        this.personRefEdit = page.getByRole('textbox', { name: 'Person Ref No' });    
        this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
        this.clientDetailsLink = page.locator('.dataview_link2').first();
        this.menupage = new MenusPage(page);
            
    }

    //functions

    async get360PageMenu(): Promise<void> {
        log('Entering View360Page.get360PageMenu');

        await this.menupage.selectMyPortal();
        await this.menupage.select360view();
        await this.page.waitForLoadState('domcontentloaded');

        console.log('360 View page Accessibility Test check');
    }   
        

    async searchClient(): Promise<void> {
        log('Entering View360Page.searchClient');
        
        await this.personRefEdit.fill("%15%");
        await this.searchButton.click();
        await this.page.waitForLoadState('domcontentloaded');

    }

    async openClientDetails(): Promise<void> {

        await this.clientDetailsLink.click();
        await this.page.waitForLoadState('domcontentloaded');
    } 

        
}