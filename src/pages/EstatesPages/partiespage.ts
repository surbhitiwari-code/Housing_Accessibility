import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../basePage.js";
import { SummaryPageActions } from "../CommonPages/summaryPageActions.js";
import { log } from "console";
import { SystemMessages } from "../CommonPages/systemMessages.js";
import { PerformSearch } from "../CommonPages/performSearch.js";  
import { MenusPage } from "../CommonPages/menuPages.js"; 

export class PartiesPage extends BasePage {

    private readonly pageTitles: Locator;
    private readonly summaryPageActions: SummaryPageActions;
    private readonly performSearch: PerformSearch;
    private readonly propertyReferenceEdit: Locator;
    private readonly menupage: MenusPage;

    constructor(page: Page) {
        super(page);
        this.summaryPageActions = new SummaryPageActions(page);
        this.performSearch = new PerformSearch(page);
        this.menupage = new MenusPage(page);
        // Locators
        this.pageTitles = page.locator("title");
        this.propertyReferenceEdit = page.locator("#P102_CLIENT_REF");
    }

    //functions

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async selectPartiesMenu(): Promise<void> {
        log('Entering PartiesPage.selectPartiesMenu');
        
        await this.menupage.selectEstates();
        await this.menupage.selectParties();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async performSearchOnPartiesPage(): Promise<void> {
        log('Entering PartiesPage.performSearchOnPartiesPage');

        await this.menupage.selectEstates();
        await this.menupage.selectParties();
        await this.performSearch.simpleSearchWithOneParam("Person Ref", "%5%");
        await this.page.waitForLoadState('domcontentloaded');
    }


    async selectPersonDetails() : Promise<void> {
        log('Entering PartiesPage.selectPersonDetails');
        
        await this.page.waitForLoadState('domcontentloaded');
        await this.summaryPageActions.selectDataviewAction("Person Details", true);
        await this.page.waitForLoadState('domcontentloaded');
        await SystemMessages.close(this.page);
    }
        
 
    async advancedSearch(): Promise<void> {
        log('Entering PartiesPage.performAdvancedSearch');
        
        await this.performSearch.perfromAdvancedSearch("Edit", this.propertyReferenceEdit, "%1%");

        await this.page.waitForLoadState('domcontentloaded');
    }

}