/*const testCases = [
    "Login Test",
    "Register Test",
    "Search Test",
    "Logout Test"
];

testCases.forEach(testCase => {
    console.log(testCase)});*/


/*const scores = [80, 45, 90, 30, 60];
const newScores = scores.map(score =>{
    return score + 10;
} )

console.log(newScores);
console.log(scores);*/

const scores = [80, 45, 90, 30, 60];
const passedScores = scores.filter(score => score >= 50);
console.log(passedScores);

const testCases = [
    { username: "admin", status: "Pass" },
    { username: "tester", status: "Fail" },
    { username: "guest", status: "Pass" },
    { username: "user01", status: "Fail" }
];

const foundUser = testCases.find(testcase => testcase.username === "guest" );
console.log(foundUser);