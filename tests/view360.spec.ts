import { log } from 'console';
import { test, expect } from '../src/fixtures/pageFixtures.js';
import "../src/hooks/hooks.js";
import { View360Page } from '../src/pages/MyPortalPages/view360Page.js';

test("View360 Client SummaryPage Scan", async ({view360Page}) => {
    log('Entering test: View360 Summary Page Scan');
    
    await view360Page.get360PageMenu();

    console.log('View360 Client Summary page Accessibility Test check');
});

test("View360 Client Summary Page Scan", async ({view360Page, menupage}) => {
    log('Entering test: View360 Summary Page Scan');
    
    await view360Page.get360PageMenu();
    await view360Page.searchClient();

    console.log('View360 Client Summary page Accessibility Test check');
});

test ("Navigate to Client Details Page", async ({ view360Page, menupage }) => {
    log('Entering test: Navigate to Client Details Page');

    await view360Page.get360PageMenu();
    await view360Page.searchClient();
    await view360Page.openClientDetails();
    
    console.log('Navigated to Client Details page');
});
