//import { test as baseTest } from "./basepage.js";
import { test as base } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { LoginPage } from '../pages/Login Pages/loginpage.js';
import { CustomerInvoicePage } from "../pages/Service Charges Pages/customerinvoicepage.js";


//define types for a page fixture
type pageFixtures = { 
    loginPage: LoginPage;
    customerInvoicePage: CustomerInvoicePage;
    accessibilityBuilder: AxeBuilder;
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