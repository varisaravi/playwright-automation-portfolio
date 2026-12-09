import { test, expect } from '@playwright/test';

test ('Valid Login', async ({page})=> {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button',{name: 'Login'}).click();

    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await expect(page.getByRole('heading',{name: 'Secure Area', exact: true})).toBeVisible();
});


test('Invalid Password', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('wrong123');
    await page.getByRole('button',{name: 'Login'}).click();

    await expect(page.getByText('Your password is invalid!')).toBeVisible();
    await expect(page.getByRole('heading',{name: 'Login Page'})).toBeVisible();
});


test ('Invalid Username', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill('wronguser');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button',{name: 'Login'}).click();

    await expect(page.getByText('Your username is invalid!')).toBeVisible();
    await expect(page.getByRole('heading',{name: 'Login Page'})).toBeVisible();
});