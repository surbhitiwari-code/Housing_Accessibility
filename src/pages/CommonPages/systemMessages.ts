import { Page } from '@playwright/test';

export class SystemMessages {

    public static async close(page: Page): Promise<void> {

        console.log('Entering SystemMessages.close');

        const buttonToClick = page.locator(
            "xpath=//*[@id='helpmessageRegion']"
        );

        try {

            // Check if system message exists and is visible
            if (await buttonToClick.isVisible()) {

                // Click the system message
                await buttonToClick.click({ timeout: 10000 });

                console.log(
                    'SystemMessages DOES exist, so clicking close'
                );

            } else {

                console.log(
                    'SystemMessages DOES NOT exist or is hidden, so doing nothing'
                );
            }

        } catch (error) {

            console.log(
                'SystemMessages NOT INTERACTABLE or page is closed, so doing nothing'
            );

            console.log(error);
        }
    }
}