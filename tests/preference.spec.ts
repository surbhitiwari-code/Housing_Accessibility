import { log } from 'console';
import { test, expect } from '../src/fixtures/pageFixtures.js';
import "../src/hooks/hooks.js";

test("Preferences Page Scan - Display", async ({preferencesPage, menupage}) => {
    log('Entering test: Preferences Page Scan Display');

    await preferencesPage.pageLoaded();
    await preferencesPage.selectPreferencesDisplay();
    
    console.log('Preferences page Accessibility Test check');
});
