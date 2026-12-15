import { test, expect } from '../src/fixtures/pagefixtures.js';
import "../src/hooks/hooks.js";

test("Estates Parties Page Scan", async ({ partiesPage, menupage, selectItemInLOV }) => {
    await menupage.selectEstates();
    await menupage.selectParties();
    expect(await partiesPage.getPageTitle()).toBe("People");
    console.log('Estates Parties page Accessibility Test check');
});

test("Simple Search Scan on Parties Page", async ({ partiesPage, performSearch, menupage, selectItemInLOV }) => {
await menupage.selectEstates();
await menupage.selectParties();
await performSearch.simpleSearchWithOneParam("Person Ref", "%5%");
});