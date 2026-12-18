//import { test as baseTest } from "./basepage.js";
import { test as base } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { LoginPage } from '../pages/LoginPages/loginPage.js';
import { CustomerInvoicePage } from "../pages/ServiceChargesPages/customerInvoicePage.js";
import { PerformSearch } from "../pages/CommonPages/performSearch.js";
import { PartiesPage } from "../pages/EstatesPages/partiespage.js";
import { MenusPage } from "../pages/CommonPages/menuPages.js";
import { SelectItemInLOV } from "../pages/CommonPages/selectItemInLOV.js";
import { SummaryPageActions } from "../pages/CommonPages/summaryPageActions.js";
import { SystemMessages } from "../pages/CommonPages/systemMessages.js";
import { MyDashboardPage } from "../pages/MyPortalPages/myDashboardPage.js";
import { View360Page } from "../pages/MyPortalPages/view360Page.js";
import { PreferencesPage } from "../pages/PreferencesPages/preferencesPage.js";


//define types for a page fixture
type pageFixtures = { 
    accessibilityBuilder: AxeBuilder;
    loginPage: LoginPage;
    customerInvoicePage: CustomerInvoicePage;
    performSearch: PerformSearch;
    partiesPage: PartiesPage;
    menupage: MenusPage;
    selectItemInLOV: SelectItemInLOV;
    summaryPageActions: SummaryPageActions;
    systemMessages: SystemMessages;
    myDashboardPage: MyDashboardPage;
    view360Page: View360Page;
    preferencesPage: PreferencesPage;

};

//extend playwright base test:
export const test = base.extend<pageFixtures>({
    
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    customerInvoicePage: async ({ page }, use) => {
        const customerInvoicePage = new CustomerInvoicePage(page);
        await use(customerInvoicePage);
    },

    performSearch: async ({ page }, use) => {
        const performSearch = new PerformSearch(page);
        await use(performSearch);
    },

    partiesPage: async ({ page }, use) => {
        const partiesPage = new PartiesPage(page);
        await use(partiesPage);
    },

    menupage: async ({ page }, use) => {
        const menupage = new MenusPage(page);
        await use(menupage);
    },

    selectItemInLOV: async ({ page }, use) => {
        const selectItemInLOV = new SelectItemInLOV(page);
        await use(selectItemInLOV);
    },

    summaryPageActions: async ({ page }, use) => {
        const summaryPageActions = new SummaryPageActions(page);
        await use(summaryPageActions);
    },

    systemMessages: async ({ page }, use) => {
        const systemMessages = new SystemMessages();
        await use(systemMessages);
    },

    myDashboardPage: async ({ page }, use) => {
        const myDashboardPage = new MyDashboardPage(page);
        await use(myDashboardPage);
    },

    view360Page: async ({ page }, use) => {
        const view360Page = new View360Page(page);
        await use(view360Page);
    },

    preferencesPage: async ({ page }, use) => {
        const preferencesPage = new PreferencesPage(page);
        await use(preferencesPage);
    },

    accessibilityBuilder: async ({ page }, use) => {
        const accessibilityBuilder = await new AxeBuilder({ page }).withTags([
            "wcag2a",
            "wcag2aa",
            "wcag21a",
            "wcag21aa",
            "wcag22a",
            "wcag22aa",
        ]);
        await use(accessibilityBuilder);
    },
});

export {expect} from "@playwright/test";