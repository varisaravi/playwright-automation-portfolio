import {test, expect} from '@playwright/test';

test('Validate posts array by userId', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(Array.isArray(responseBody)).toBe(true);
    expect(responseBody.length).toBeGreaterThan(0);

    const userFilter = responseBody.filter(post => post.userId === 1);

    expect(userFilter.length).toBeGreaterThan(0);
    for(const post of userFilter){
        expect(post.userId).toBe(1);
    }
});