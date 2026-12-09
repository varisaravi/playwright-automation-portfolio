import {test, expect} from '@playwright/test';

test('Validate post response', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('userId');
    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('title');
    expect(typeof responseBody.userId).toBe('number');
    expect(typeof responseBody.title).toBe('string');
})