function greetUser(username){
    return "Hello " + username;
}

console.log(greetUser("varisara"));


function calculateTotal(price, quantity){
    return price * quantity;
}

console.log(calculateTotal(100,3));
console.log(calculateTotal(250,2));

const checkScore = score => {
    if(score >= 50){
        return "Pass";
    }else{
        return "Fail";
    }
}

console.log(checkScore(80));
console.log(checkScore(40));
console.log(checkScore(50));


const testCases = [
    {
        username: "admin",
        password: "123456",
        expectedResult: "Login Success"
    },
    {
        username: "tester",
        password: "wrong123",
        expectedResult: "Login Failed"
    },
    {
        username: "guest",
        password: "123456",
        expectedResult: "Login Failed"
    }
];

function checkLogin(username, password){
    if (username === "admin" && password === "123456"){
        return "Login Success";
    }else{
        return "Login Failed";
    }
}
        
for (const user of testCases){
    const actualResult = checkLogin(user.username, user.password);
    const status = actualResult === user.expectedResult ? "PASS" : "FAIL";

    console.log("Username: " + user.username);
    console.log("Actual Result: " + actualResult);
    console.log("Expected Result: " + user.expectedResult);
    console.log("Test Status: " + status);
    console.log("------------------------------------------")
}