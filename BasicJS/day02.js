const fruits = ["Apple", "Banana", "Orange"];

console.log(fruits[0]);
console.log(fruits[fruits.length-1]);
console.log(fruits.length);
fruits.push("Mango");
console.log(fruits);


const user = {
    username: "tester01",
    password: "test123",
    age: 25,
    isActive: true
}

console.log(user.username);
console.log(user.password);
console.log(user.isActive);


/*const scores = [80, 45, 90, 30, 60];

for (let score = 0; score < scores.length; score++) {
    const reviewScore = scores[score];
    if (reviewScore >= 50) {
        console.log(reviewScore+" Pass");
    }else{console.log(reviewScore+" Fail");}
}*/

const scores = [80, 45, 90, 30, 60];
for (const score of scores){
    if(score >= 50){
        console.log(score+" Pass");
    }else{
        console.log(score+" Fail");
    }
}


const testCase = [
    {
        username: "admin",
        password: "12345",
        expectedResult: "Login Success"
    },
    {
        username: "varisara",
        password: "prink12",
        expectedResult: "Login Success"
    },
    {
        username: "tester",
        password: "nothave",
        expectedResult: "Login Failed"
    }
];
for (const user of testCase) {
    console.log("Username:", user.username);
    console.log("Expected Result:", user.expectedResult)
    console.log("---------------------------------")
}