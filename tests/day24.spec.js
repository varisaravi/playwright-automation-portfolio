import {test, expect} from '@playwright/test';

test('Validate post API', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.title).toMatch(/sunt/);
    expect(responseBody.body).not.toBeNull();
});