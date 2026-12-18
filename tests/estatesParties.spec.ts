import { log } from "console";
import { test, expect } from "../src/fixtures/pageFixtures.js";
import "../src/hooks/hooks.js";

test("Estates Parties Page Scan", async ({ partiesPage}) => {
  log("Entering test: Estates Parties Page Scan");

  await partiesPage.selectPartiesMenu();
  
  expect(await partiesPage.getPageTitle()).toBe("People");
  console.log("Estates Parties page Accessibility Test check");
});

test("Simple Search Scan on Parties Page", async ({partiesPage}) => {
  log("Entering test: Simple Search Scan on Parties Page");

  await partiesPage.performSearchOnPartiesPage();

  console.log("Performed Simple Search on Parties page");
});


test("Navigate to Person Details Page", async ({partiesPage}) => {
  log("Entering test: Navigate to Person Details Page");

  await partiesPage.performSearchOnPartiesPage();
  await partiesPage.selectPersonDetails();

  expect(await partiesPage.getPageTitle()).toBe("Person Details");
  console.log("Navigated to Person Details page");
});

// test("Perform Advanced Search on Parties Page", async ({ partiesPage, performSearch, menupage}) => {
//     log('Entering test: Perform Advanced Search on Parties Page');
//     await menupage.selectEstates();
//     await menupage.selectParties();
//     await partiesPage.advancedSearch();
//     console.log('Performed Advanced Search on Parties page');
// });
