import AxeBuilder from "@axe-core/playwright";
import { test as base } from "@playwright/test";

type CustomFixtures = {
    accessibilityBuilder: AxeBuilder;
};

export const test = base.extend<CustomFixtures>({
    accessibilityBuilder: async ({ page }, use) => {
        const accessibilityBuilder = await new AxeBuilder({ page }).withTags([
            "wcag2a",
            "wcag2aa",
            "wcag21a",
            "wcag21aa",
            "wcag22a",
            "wcag22aa"
        ]);
        await use(accessibilityBuilder);
    },

});

export const expect = base.expect;
//export {expect} from "@playwright/test";