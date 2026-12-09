import {test, expect} from '@playwright/test';

test ('Cross Browser Login Page', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await expect(page.getByRole('heading', {name: 'Login Page'})).toBeVisible();
    await expect(page.getByLabel('Username')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
});