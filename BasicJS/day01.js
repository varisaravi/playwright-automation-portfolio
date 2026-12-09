const username = "varisara";
const password = "12345";
const age = 28;
const isLogin = true;

/*console.log(typeof username);
console.log(password);
console.log(typeof age);
console.log(isLogin);8*/

/*if (username === "varisara" && password == 12345) {
    console.log("Login Success");
}else {
    console.log("Invalid username and password");
}*/

function checkLogin(username,password) {
    if (username === "varisara" && password == 12345) {
    return "Login Success";
    }
    return "Login Failed"
}

console.log(checkLogin("varisara","12345"));
console.log(checkLogin("varisar",12345));

