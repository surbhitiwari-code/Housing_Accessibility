import { test, expect } from '../src/fixtures/pagefixtures.js';
//import { LoginPage } from '../src/pages/Login Pages/loginpage.js';
import "../src/hooks/hooks.js";
import { CustomerInvoicePage } from '../src/pages/Service Charges Pages/customerinvoicepage.js';
const baseUrl = process.env.BASE_URL;

if (!baseUrl) {
    throw new Error('BASE_URL is not set. Check the selected environment file.');
}

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage(baseUrl);
});

test.describe('Accessibility Testing', () => {
  test('Login Page Scan', async ({ loginPage}) => {
   // await loginPage.goToLoginPage(env.baseUrl);
    await loginPage.goTo(baseUrl);
    expect(await loginPage.getPageTitle()).toBe("Login");
    console.log('Login page Accessibility Test check');
    expect(await loginPage.forgotPassword()).toBeTruthy();
    

  });
});

test.describe('Accessibility Testing', () => {
  test('Customer Invoice Summary Page Scan', async ({ loginPage, customerInvoicePage }) => {
    await loginPage.validLogin(process.env.USERNAME!, process.env.PASSWORD!);
    expect(await customerInvoicePage.getPageTitle()).toBe("Customer Invoices");

  });
});