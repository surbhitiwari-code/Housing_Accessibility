import { Page, Locator, expect } from '@playwright/test';
import { SelectItemInLOV } from '../Common Pages/SelectItemInLOV.js';

export class PerformSearch {
    readonly page: Page;
    readonly toggleSearchBtn: Locator;
    readonly firstSearchPrefEdit: Locator;

    constructor(page: Page) {
        this.page = page;

       // Locators
        this.toggleSearchBtn = page.locator("//button[@id='toggleSearch']");
        this.firstSearchPrefEdit = page.locator("//div/input[contains(@id,'SEARCH_TEXT_1') and (@type='text')]");
    }

    // Method Overloading
    async simpleSearchWithOneParam(firstSearchOption: string,
        firstSearchValue: string): Promise<void>;

    async simpleSearchWithOneParam(
        firstSearchOption: string,
        firstSearchValue: string,
        numberOfRecordExpectedToBeFound: string
    ): Promise<void>;

    // Actual implementation
    async simpleSearchWithOneParam(
        firstSearchOption: string,
        firstSearchValue: string,
        numberOfRecordExpectedToBeFound: string = "1"
    ): Promise<void> {

        console.log("Entering PerformSearch.simpleSearchWithOneParam");
        console.log(`Supplied - firstSearchOption: ${firstSearchOption}`);
        console.log(`Supplied - firstSearchValue: ${firstSearchValue}`);
        console.log(
            `Supplied - numberOfRecordExpectedToBeFound: ${numberOfRecordExpectedToBeFound}`
        );

        // Wait for page to load
        await this.page.waitForLoadState('load');

        // Expand search panel if collapsed
        await this.toggleSearchBtn.waitFor({ state: 'visible' });

        const isExpanded =
            await this.toggleSearchBtn.getAttribute('aria-expanded');

        if (isExpanded?.toLowerCase() === 'false') {
            await this.toggleSearchBtn.click();
        }

        // Select search option from LOV
        await new SelectItemInLOV(this.page).selectionOutsideFrameSearch(
            "SEARCH_FIELD_1",
            firstSearchOption
        );

        // Enter search value
        await this.firstSearchPrefEdit.fill(firstSearchValue);

        // // Verify expected record count
        // await this.performCountAndVerifyRecordsFound(
        //     numberOfRecordExpectedToBeFound
        // );

        // Click Search button
        const searchRegionId = await this.toggleSearchBtn.getAttribute('aria-controls');
        if (!searchRegionId) {
            throw new Error('Search panel does not expose its controlled region.');
        }

        const searchButton = this.page.locator(`#${searchRegionId}`).getByRole('button', {
            name: 'Search',
            exact: true
        });

        await searchButton.click();

        // Wait for page load
        await this.page.waitForLoadState('load');
    }


    // // Existing count verification helper should be implemented here
    // private async performCountAndVerifyRecordsFound(
    //     expectedCount: string
    // ): Promise<void> {
    //     // TODO: Implement record count verification logic
    // }
}
