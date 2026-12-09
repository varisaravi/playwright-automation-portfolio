import { test, expect } from "@playwright/test";
import { loginTestData } from "./test-data/loginData.js";

for (const testCase of loginTestData) {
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