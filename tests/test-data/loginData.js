export const loginTestData = [
    {
        testName: 'Valid Login',
        username: 'tomsmith',
        password: 'SuperSecretPassword!',
        expectedMessage: 'You logged into a secure area!'
    },
    {
        testName: 'Invalid Password',
        username: 'tomsmith',
        password: 'wrong123',
        expectedMessage: 'Your password is invalid!'
    },
    {
        testName: 'Invalid Username',
        username: 'wronguser',
        password: 'SuperSecretPassword!',
        expectedMessage: 'Your username is invalid!'
    }
];