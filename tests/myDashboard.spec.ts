import { log } from 'console';
import { test, expect } from '../src/fixtures/pageFixtures.js';
import "../src/hooks/hooks.js";

test("My Portal Page Scan", async ({myDashboardPage, menupage}) => {
    log('Entering test: My Portal Page Scan');

    await myDashboardPage.getMyDashboardMenu();
    
    console.log('My Dashboard page Accessibility Test check');
});