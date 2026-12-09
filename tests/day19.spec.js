import {test, expect} from '@playwright/test';

test('Put data', async ({request}) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                id: 1,
                title: 'Updated Post Title',
                body: 'This post has been updated.',
                userId: 1
            }
        }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('Updated Post Title');
    expect(responseBody.body).toBe('This post has been updated.');
    expect(responseBody.userId).toBe(1);
});

test('Patch data', async ({request}) => {
    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: 'My New Post Title',
            }
        }
    );
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe('My New Post Title');
    expect(responseBody.userId).toBe(1);
});