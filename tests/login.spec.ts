import { log } from 'console';
import { test, expect } from '../src/fixtures/pageFixtures.js';
import "../src/hooks/hooks.js";
import { CustomerInvoicePage } from '../src/pages/ServiceChargesPages/customerInvoicePage.js';
const baseUrl = process.env.BASE_URL;

if (!baseUrl) {
    throw new Error('BASE_URL is not set. Check the selected environment file.');
}

  test('Login Page Scan', async ({ loginPage}) => {
    log('Entering test: Login Page Scan');
     
    await loginPage.goTo(baseUrl);

    expect(await loginPage.getPageTitle()).toBe("Login");
    expect(await loginPage.forgotPassword()).toBeTruthy();
    console.log('Login page Accessibility Test check');
    

  });

  test('Customer Invoice Summary Page Scan', async ({ customerInvoicePage }) => {
    log('Entering test: Customer Invoice Summary Page Scan');

    expect(await customerInvoicePage.getPageTitle()).toBe("Customer Invoices");

  });
