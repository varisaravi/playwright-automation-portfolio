import {test, expect} from '@playwright/test';

test('Get posts by userId', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts',
        {
            params: {
                userId: 1
            }
        });
    
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.length).toBeGreaterThan(0);

    for(const post of responseBody){
        expect(post.userId).toBe(1);
    }
})