import { Page, Locator } from '@playwright/test';

export class SelectItemInLOV {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
    
    //Method to select an item from a List of Values (LOV) outside of a frame
    async selectionOutsideFrameSearch(
    xpathForSearch: string,strItemToSelect: string): Promise<void> {

    console.log("Entering SelectItemInLOV.selectionOutsideFrameSearch");

    let xpathFull: string;
    let searchLOV: Locator;

    // Try NEW Style LOV first
    try {
        xpathFull = `//div/input[contains(@id,'${xpathForSearch}') and (@type='text')]`;

        console.log(`Derived xpathFull: ${xpathFull}`);

        searchLOV = this.page.locator(`xpath=${xpathFull}`);

        // Check whether NEW Style LOV exists
        if (await searchLOV.count() === 0) {
            throw new Error("New Style LOV not found");
        }

        // Scroll to top of page
        await this.page.evaluate(() => window.scrollTo(0, 0));

    } catch (error) {

        // OLD Style LOV
        console.log("Must be OLD style LOV (NEW style LOV not found)");

        xpathFull = `//span[contains(@id,'${xpathForSearch}-container')]`;

        console.log(`Derived xpathFull: ${xpathFull}`);

        searchLOV = this.page.locator(`xpath=${xpathFull}`);

        // Scroll to top of page
        await this.page.evaluate(() => window.scrollTo(0, 0));
    }

    // Select item from LOV
    await this.selectionOutsideFrame(searchLOV, strItemToSelect);
}

private async selectionOutsideFrame(searchLOV: Locator, strItemToSelect: string): Promise<void> {
    await searchLOV.click();

    if (await searchLOV.isEditable()) {
        await searchLOV.fill(strItemToSelect);
    } else {
        await this.page.keyboard.type(strItemToSelect);
    }

    await this.page
        .getByText(strItemToSelect, { exact: true })
        .filter({ visible: true })
        .click();
}
}
    