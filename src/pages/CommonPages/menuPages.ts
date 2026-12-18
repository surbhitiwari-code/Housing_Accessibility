import { Page, Locator } from '@playwright/test';

export class MenusPage {

    constructor(private readonly page: Page) {}

    // Private method to expand top-level menu
    private async clickNewTopLevelMenu(menuText: string): Promise<void> {

        console.log('Entering MenusPage.clickNewTopLevelMenu');
        console.log(`Supplied - menuText: ${menuText}`);

        await this.page.waitForLoadState('domcontentloaded');

        let menuNotExpanded: boolean = false;
        let menuItem: Locator;

        // Translate menu text if required
        // menuText = Translate.run(menuText);

        // Primary XPath
        const primaryXPath =
            `xpath=.//li/div/a[text()=${this.xpathLiteral(menuText)}]/../../span[1]`;

        // Alternative XPath
        const alternativeXPath =
            `xpath=.//li/div/a[text()=${this.xpathLiteral(menuText)}]/../span[1]`;

        console.log(`Primary XPath: ${primaryXPath}`);

        // Find menu item using primary XPath
        if (await this.page.locator(primaryXPath).count() > 0) {

            menuItem = this.page.locator(primaryXPath).first();

        } else {

            console.log(`Trying alternative XPath: ${alternativeXPath}`);

            menuItem = this.page.locator(alternativeXPath).first();
        }

        // XPath for menu text
        const menuTextXPath =
            `xpath=//a[text()=${this.xpathLiteral(menuText)}]`;

        console.log(`Menu Text XPath: ${menuTextXPath}`);

        const menuItemText = this.page.locator(menuTextXPath).first();

        // Check whether menu is expanded
        try {

            if (await menuItemText.count() === 0) {

                menuNotExpanded = true;

                console.log(
                    'Menu element not found. Assuming menu is NOT expanded.'
                );

            } else {

                const ariaExpanded =
                    await menuItemText.getAttribute('aria-expanded');

                if (ariaExpanded === null) {

                    menuNotExpanded = false;

                    console.log(
                        'Menu is NOT expandable. Ignoring.'
                    );

                } else {

                    menuNotExpanded =
                        ariaExpanded.toLowerCase() === 'false';
                }
            }

        } catch (error) {

            menuNotExpanded = true;

            console.log(
                'Error occurred. Assuming menu is NOT expanded.'
            );

            console.log(error);
        }

        // Click only if menu is not expanded
        if (menuNotExpanded) {

            console.log(
                'Menu was NOT expanded, so expanding it'
            );

            await menuItem.click();
        }

        await this.page.waitForLoadState('domcontentloaded');
    }

    // Safely handle menu names containing quotes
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

    // Public method to click submenu item
public async clickSubMenuItem(menuText: string): Promise<void> {

    console.log('Entering MenusPage.clickSubMenuItem');
    console.log(`Supplied - menuText: ${menuText}`);

    await this.page.waitForLoadState('domcontentloaded');

    const menuItem = this.page
        .locator('#t_TreeNav')
        .getByRole('treeitem', { name: menuText, exact: true });

    await menuItem.click();

    console.log(`Successfully clicked submenu: ${menuText}`);
}


    // Public method to select Estates menu
    public async selectEstates(): Promise<void> {

        console.log('Entering MenusPage.selectEstates');

        await this.clickNewTopLevelMenu('Estates ');
    }

    public async selectParties(): Promise<void> {

    console.log('Entering MenusPage.selectParties');

    await this.clickSubMenuItem('Parties');
}

public async selectMyPortal(): Promise<void> {

        console.log('Entering MenusPage.selectMyPortal');

        await this.clickNewTopLevelMenu('Myportal');
    }

public async selectMyDashboard(): Promise<void> {

    console.log('Entering MenusPage.selectMyDashboard');

    await this.clickSubMenuItem('MyDashboard');
}

    public async select360view(): Promise<void> {

    console.log('Entering MenusPage.select360view');

    await this.clickSubMenuItem('360view');
}
}