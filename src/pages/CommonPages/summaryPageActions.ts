import { Page, Locator } from '@playwright/test';

export class SummaryPageActions {

    private readonly genericHamberFirstRowbutton: Locator;
    private readonly genericHamberSecondRowbutton: Locator;

    constructor(private readonly page: Page) {

        // YOUR_FIRST_ROW_HAMBURGER_LOCATOR and YOUR_SECOND_ROW_HAMBURGER_LOCATOR should be replaced with the actual locators for the hamburger buttons in your application.
        this.genericHamberFirstRowbutton = page.locator(
            '#menuBtn1'
        );

        this.genericHamberSecondRowbutton = page.locator(
            '#menuBtn2'
        );
    }

    public async selectDataviewAction(
        actionToSelect: string,
        exactMatchRequired: boolean = false,
        scrollIntoView: boolean = false,
        secondRow: boolean = false
    ): Promise<void> {

        console.log('Entering SummaryPageActions.selectDataviewAction');
        console.log(`Supplied - actionToSelect: ${actionToSelect}`);
        console.log(`Supplied - exactMatchRequired: ${exactMatchRequired}`);
        console.log(`Supplied - scrollIntoView: ${scrollIntoView}`);
        console.log(`Supplied - secondRow: ${secondRow}`);

        await this.page.waitForLoadState('domcontentloaded');

        let xpathOfWebElement: string;
        let xpathOfWebElementAlternative: string;

        // Exact match or partial match
        if (exactMatchRequired) {

            xpathOfWebElement =
                `xpath=//span/button[text()=${this.xpathLiteral(actionToSelect)}][1]`;

            xpathOfWebElementAlternative =
                `xpath=//span/a[text()=${this.xpathLiteral(actionToSelect)}][1]`;

        } else {

            xpathOfWebElement =
                `xpath=//span/button[contains(text(),${this.xpathLiteral(actionToSelect)})]`;

            xpathOfWebElementAlternative =
                `xpath=//span/a[contains(text(),${this.xpathLiteral(actionToSelect)})]`;
        }

        // Click hamburger menu on first or second row
        if (secondRow) {

            console.log('Clicking second row hamburger menu');

            await this.genericHamberSecondRowbutton.click();

        } else {

            console.log('Clicking first row hamburger menu');

            await this.genericHamberFirstRowbutton.click();
        }

        // Primary and alternative locators
        const primaryLocator = this.page.locator(xpathOfWebElement).first();

        const alternativeLocator = this.page.locator(
            xpathOfWebElementAlternative
        ).first();

        let webElementToClick: Locator;

        // Try primary XPath first
        if (await primaryLocator.count() > 0) {

            console.log(`Using primary XPath: ${xpathOfWebElement}`);

            webElementToClick = primaryLocator;

        } else {

            console.log(
                'Primary XPath not found. Trying alternative XPath.'
            );

            console.log(
                `Alternative XPath: ${xpathOfWebElementAlternative}`
            );

            webElementToClick = alternativeLocator;
        }

        // Scroll only when explicitly requested
        if (scrollIntoView) {

            console.log('Scrolling element into view');

            await webElementToClick.scrollIntoViewIfNeeded();
        }

        // Click selected action
        await webElementToClick.click();

        console.log(
            `Successfully selected Dataview action: ${actionToSelect}`
        );
    }

    // Helper method to safely handle XPath text containing quotes
    private xpathLiteral(value: string): string {

        if (!value.includes("'")) {
            return `'${value}'`;
        }

        if (!value.includes('"')) {
            return `"${value}"`;
        }

        return `concat(${value
            .split("'")
            .map(part => `'${part}'`)
            .join(`, "'", `)})`;
    }
}