import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "../basePage.js";

export class LoginPage extends BasePage {

    //Encapsulation is used to hide the locators and page object from other classes. The locators are private and can only be accessed within the class.
    // The page object is also private and can only be accessed within the class. This is done to prevent other classes from accessing the locators and page object directly.
    // The locators and page object can only be accessed through the public methods of the class. 
    // This is done to ensure that the locators and page object are used correctly and consistently throughout the application.
    // Locators
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly signInButton: Locator;
    private readonly pageTitles: Locator;
    private readonly forgotPasswordLink: Locator;

    constructor(page: Page) {
        super(page);

        // Locators
        this.username = page.getByPlaceholder('Username', { exact: true })
        this.password = page.getByPlaceholder('Password', { exact: true })
        this.signInButton = page.getByRole('button', { name: 'Login', exact: true })
        this.pageTitles = page.locator("title");
        this.forgotPasswordLink = page.getByRole('link', { name: 'Reset Your Password' })
    }

    //functions

    async goToLoginPage(baseUrl: string): Promise<void> {
        await this.page.goto(baseUrl);
    }

    async goTo(baseUrl: string) {
        await this.page.goto(baseUrl);
        await expect(this.page).toHaveTitle("Login");
        await this.page.waitForTimeout(5000);
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async validLogin(username: string, password: string) 
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInButton.click();

    }

    async forgotPassword(): Promise<boolean> 
    {
        return this.forgotPasswordLink.isVisible();
    }
}