import {test, expect} from '@playwright/test';

test.describe('Login Page', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('');
    });
    
    test('SD_TC_002: page title is Swag Labs', async ({page}) => {
        await expect(page).toHaveTitle('Swag Labs');
    });

    test('SD_TC_003: Login button is visible', async ({page}) => {
        await expect(page.getByRole('button', {name: 'Login'})).toBeVisible();
    });
});