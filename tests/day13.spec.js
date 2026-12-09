import { test, expect } from '@playwright/test';

const testCases = [
    {
        testName: 'Valid Login',
        username: 'tomsmith',
        password: 'SuperSecretPassword!',
        expectedMessage: 'You logged into a secure area!'
    },
    {
        testName: 'Invalid Password',
        username: 'tomsmith',
        password: 'wrong123',
        expectedMessage: 'Your password is invalid!'
    },
    {
        testName: 'Invalid Username',
        username: 'wronguser',
        password: 'SuperSecretPassword!',
        expectedMessage: 'Your username is invalid!'
    }
];

for (const testCase of testCases){
    test(testCase.testName, async ({page}) => {
        await page.goto('https://the-internet.herokuapp.com/login');
        
        await page.getByLabel('Username').fill(testCase.username);
        await page.getByLabel('Password').fill(testCase.password);
        await page.getByRole('button', {name: 'Login'}).click();

        await expect(
            page.getByText(testCase.expectedMessage)
        ).toBeVisible();
    });
}