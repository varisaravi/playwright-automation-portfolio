import {test, expect} from '@playwright/test';

test('Create a new post', async ({request}) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'Learning Playwright API Testing',
            body: 'This is my first POST request.',
            userId: 1
        }
    });
    expect (response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Learning Playwright API Testing');
    expect(responseBody.body).toBe('This is my first POST request.');
    expect(responseBody.userId).toBe(1);
    expect(responseBody.id).toBeDefined();
})