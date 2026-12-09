import { test, expect } from '@playwright/test';

/*test ('check heading', async ({page}) => {
    await page.goto('https://example.com');

    await expect(
        page.getByRole('heading',{name: 'Example Domain'})
    ).toBeVisible();
});

test ('check link', async ({page}) => {
    await page.goto('https://example.com');

    await expect(
        page.getByRole('link',{name: 'Learn more'})
    ).toBeVisible();
});*/

/*test ('check text', async ({page}) => {
    await page.goto('https://example.com');

    await expect(
        page.getByText('This domain is for use in documentation examples without needing permission')
    ).toBeVisible();
});*/

/*test ('check placeholder', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await expect(page.getByLabel('username')).toBeVisible();
    await expect(page.getByLabel('password')).toBeVisible();
});*/

test ('check login', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button',{name: 'Login'}).click();
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
});