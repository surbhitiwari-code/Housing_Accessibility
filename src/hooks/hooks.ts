import { test, expect } from '../../src/fixtures/pagefixtures.js';
import type AxeBuilder from '@axe-core/playwright';
//const env = require('../../utils/env');

import * as env from '../utils/env.js';

test.beforeAll(async () => {
    console.log('Starting accessibility suite');
   // await page.goto('https://lg-linux-hou1.development.local/ords/housys01_ax/f?p=HOUSMSC:191::::::');
});

test.beforeEach(async ({ loginPage, page }, testInfo) => {
    console.log('Before Each Test');

    // Skip login/setup for the specific test titled 'Login Page'
    if (testInfo.title && testInfo.title.includes('Login Page')) {
        console.log('Skipping login/setup for test:', testInfo.title);
        return;
    }

    const loginPageInstance = loginPage;
    if (!env.baseUrl || !env.username || !env.password) {
        throw new Error('BASE_URL, LOGIN_USERNAME, and LOGIN_PASSWORD must be set.');
    }

    await page.goto(env.baseUrl);
    await loginPageInstance.validLogin(env.username, env.password);
    await expect(page.getByText('NEC Housing', { exact: true })).toBeVisible();
});

test.afterAll(async () => {
    console.log('Finished accessibility suite');
});

test.afterEach(async ({ page, accessibilityBuilder }) => {
    console.log('After Each Test');

    const accessibilityScanResults = await accessibilityBuilder.analyze();

    expect(accessibilityScanResults.violations).toEqual([]);

});
