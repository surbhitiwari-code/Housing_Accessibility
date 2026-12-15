import { test, expect } from '../src/fixtures/pagefixtures.js';
import "../src/hooks/hooks.js";
import { CustomerInvoicePage } from '../src/pages/Service Charges Pages/customerinvoicepage.js';
import { PerformSearch } from '../src/pages/Common Pages/performsearch.js';

test ( "Simple Search Scan on Customer Invoice Page", async ({ customerInvoicePage, performSearch }) => {
    await performSearch.simpleSearchWithOneParam("Invoice Ref", "%5%");

})