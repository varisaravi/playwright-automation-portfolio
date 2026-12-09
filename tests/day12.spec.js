import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/login');
    });

    test ('Valid Login @smoke', async ({page})=> {
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button',{name: 'Login'}).click();

    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    });

    test('Invalid Password @regression', async ({page}) => {

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('wrong123');
    await page.getByRole('button',{name: 'Login'}).click();

    await expect(page.getByText('Your password is invalid!')).toBeVisible();
    await expect(page.getByRole('heading',{name: 'Login Page'})).toBeVisible();
    });

    test ('Invalid Username @regression', async ({page}) => {
    await page.getByLabel('Username').fill('wronguser');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button',{name: 'Login'}).click();

    await expect(page.getByText('Your username is invalid!')).toBeVisible();
    });
})