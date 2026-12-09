import {test, expect} from './fixtures.js';
import { loginTestData } from './test-data/loginData.js';

for (const testCase of loginTestData) {
    test(testCase.testName, async ({loginPage}) => {
        await loginPage.goto();

        await loginPage.login(testCase.username, testCase.password);

        await expect(loginPage.getMessage(testCase.expectedMessage)).toBeVisible();
    });
}