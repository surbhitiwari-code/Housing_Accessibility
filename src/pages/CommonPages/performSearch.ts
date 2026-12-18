import { Page, Locator, expect } from '@playwright/test';
import { SelectItemInLOV } from './selectItemInLOV.js';

export class PerformSearch {
    readonly page: Page;
    readonly toggleSearchBtn: Locator;
    readonly firstSearchPrefEdit: Locator;
    readonly advancedSearchLink: Locator;
    readonly advancedSearchAlternateLink: Locator;
    private readonly frame: FrameLocator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

       // Locators
        this.toggleSearchBtn = page.locator("//button[@id='toggleSearch']");
        this.firstSearchPrefEdit = page.locator("//div/input[contains(@id,'SEARCH_TEXT_1') and (@type='text')]");
        this.advancedSearchLink = page.locator("#advsearch");
        this.advancedSearchAlternateLink = page.locator("//a[contains(@id,'ADVANCED_SEARCH_ALTERNATE')]");
        // Advanced Search iframe
        this.frame = page.frameLocator("iframe[scrolling='auto']");
        this.searchButton = this.frame.locator('#adv_search');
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

    // Method to select Advanced Search
    async selectAdvancedSearch(): Promise<void> {
    console.log('Entering PerformSearch.selectAdvancedSearch');

    await this.page.evaluate(() => window.scrollTo(0, 0));

    const isExpanded = await this.toggleSearchBtn.getAttribute('aria-expanded');

    if (isExpanded === 'false') {
        await this.toggleSearchBtn.click();
    }

    if (await this.advancedSearchLink.isVisible()) {
        await this.advancedSearchLink.click();
    } else {
        await this.advancedSearchAlternateLink.click();
    }
}

   //Advanced Search method

   // OVERLOADED - 1 search field
    async perfromAdvancedSearch(
        firstElementType: string,
        firstWebElement: Locator,
        firstData: string
    ): Promise<void>;

    // OVERLOADED - 2 search fields
    async perfromAdvancedSearch(
        firstElementType: string,
        firstWebElement: Locator,
        firstData: string,
        secondElementType: string,
        secondWebElement: Locator,
        secondData: string
    ): Promise<void>;

    // OVERLOADED - 3 search fields
    async perfromAdvancedSearch(
        firstElementType: string,
        firstWebElement: Locator,
        firstData: string,
        secondElementType: string,
        secondWebElement: Locator,
        secondData: string,
        thirdElementType: string,
        thirdWebElement: Locator,
        thirdData: string
    ): Promise<void>;

    // Common implementation
    async perfromAdvancedSearch(
        firstElementType: string,
        firstWebElement: Locator,
        firstData: string,
        secondElementType?: string,
        secondWebElement?: Locator,
        secondData?: string,
        thirdElementType?: string,
        thirdWebElement?: Locator,
        thirdData?: string
    ): Promise<void> {

        console.log('Entering PerformSearch.perfromAdvancedSearch');

        console.log(`Supplied - firstElementType: ${firstElementType}`);
        console.log(`Supplied - firstData: ${firstData}`);
        console.log(`Supplied - secondElementType: ${secondElementType}`);
        console.log(`Supplied - secondData: ${secondData}`);
        console.log(`Supplied - thirdElementType: ${thirdElementType}`);
        console.log(`Supplied - thirdData: ${thirdData}`);

        // First search field
        await this.handleSearchField(
            firstElementType,
            firstWebElement,
            firstData
        );

        // Second search field
        if (secondElementType && secondWebElement && secondData !== undefined) {
            await this.handleSearchField(
                secondElementType,
                secondWebElement,
                secondData
            );
        }

        // Third search field
        if (thirdElementType && thirdWebElement && thirdData !== undefined) {
            await this.handleSearchField(
                thirdElementType,
                thirdWebElement,
                thirdData
            );
        }

        // Click Search button
        await this.searchButton.click();
    }

    // Reusable method to handle LOV and EDIT fields
    private async handleSearchField(
        elementType: string,
        element: Locator,
        data: string
    ): Promise<void> {

        switch (elementType.toUpperCase()) {

            case 'LOV':
                await element.click();

                // Replace with your actual LOV selection method
                await this.selectItemInLOV(element, data);
                break;

            case 'EDIT':
                await element.fill(data);
                break;

            default:
                throw new Error(`Unsupported element type: ${elementType}`);
        }
    }

    // Placeholder for LOV selection logic
    private async selectItemInLOV(
        element: Locator,
        data: string
    ): Promise<void> {
        // Implement your LOV selection logic here.
        // The LOV may open outside the iframe.
        throw new Error('selectItemInLOV is not implemented');
    }
}
