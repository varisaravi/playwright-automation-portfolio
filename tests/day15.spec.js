import {test, expect} from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { loginTestData } from './test-data/loginData.js';

for (const testCase of loginTestData){
    test(testCase.testName, async ({page}) => {
        const loginPage = new LoginPage(page);
        
        await loginPage.goto();

        await loginPage.login(testCase.username, testCase.password);

        //await expect(page.getByText(testCase.expectedMessage)).toBeVisible();
        await expect(loginPage.getMessage(testCase.expectedMessage)).toBeVisible();
    });
}