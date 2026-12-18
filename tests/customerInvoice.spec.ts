import { test, expect } from '../src/fixtures/pageFixtures.js';
import "../src/hooks/hooks.js";
import { CustomerInvoicePage } from '../src/pages/ServiceChargesPages/customerInvoicePage.js';
import { PerformSearch } from '../src/pages/CommonPages/performSearch.js';

test ( "Simple Search Scan on Customer Invoice Page", async ({ customerInvoicePage, performSearch }) => {
    console.log('Entering test: Simple Search Scan on Customer Invoice Page');

    await performSearch.simpleSearchWithOneParam("Invoice Ref", "%1%");
})