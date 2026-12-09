import {test, expect} from '@playwright/test';

test('Access API with token', async ({request}) => {
    const response = await request.get('https://httpbin.org/bearer', {
        headers: {
            Authorization: 'Bearer test-token-123'
        }
    });

    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody.authenticated).toBe(true);
});

test('Access API without token', async ({request}) => {
    const response = await request.get('https://httpbin.org/bearer');

    expect(response.status()).toBe(401);
})