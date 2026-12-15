//import { test as baseTest } from "./basepage.js";
import { test as base } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { LoginPage } from '../pages/Login Pages/loginpage.js';
import { CustomerInvoicePage } from "../pages/Service Charges Pages/customerinvoicepage.js";
import { PerformSearch } from "../pages/Common Pages/performsearch.js";
import { PartiesPage } from "../pages/Estates Pages/partiespage.js";
import { MenusPage } from "../pages/Common Pages/MenuPages.js";
import { SelectItemInLOV } from "../pages/Common Pages/SelectItemInLOV.js";

//define types for a page fixture
type pageFixtures = { 
    accessibilityBuilder: AxeBuilder;
    loginPage: LoginPage;
    customerInvoicePage: CustomerInvoicePage;
    performSearch: PerformSearch;
    partiesPage: PartiesPage;
    menupage: MenusPage;
    selectItemInLOV: SelectItemInLOV;

    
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

    accessibilityBuilder: async ({ page }, use) => {
        const accessibilityBuilder = await new AxeBuilder({ page }).withTags([
            "wcag2a",
            "wcag2aa",
            "wcag21a",
            "wcag21aa",
            "wcag22a",
            "wcag22aa"
        ]);
        await use(accessibilityBuilder);
    },
});

export {expect} from "@playwright/test";