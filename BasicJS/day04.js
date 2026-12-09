/*const loginPromise = new Promise((resolve,reject) => {
    const success = true;
    if (success) {
        resolve("Login success");
    } else {
        reject("Login Failed");
    }
});

loginPromise
    .then(result => console.log(result))
    .catch(error => console.log(error));*/


/*function getUser() {
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("User data loaded");
        }, 2000);
    });
}

async function getUserData() {
    console.log("Loading...");
    const result = await getUser();

    console.log(result);
}

getUserData();*/

//ถ้า username เป็น "admin" และ password เป็น "123456" ให้คืนค่า "Login Success"
//หากไม่ตรง ให้คืนค่า "Login Failed"
//จำลองเวลาตรวจสอบ 2 วินาทีด้วย setTimeout และ Promise
//เรียก Function ด้วย await และแสดงผลลัพธ์ด้วย console.log()



function getUser() {
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("User data loaded");
        }, 2000);
    });
}

async function checkLogin(username, password) {
    await getUser();

    if (username === "admin" && password === "123456") {
        return "Login Success";
    } else {
        return "Login Failed";
    }
}

async function login() {
    const result1 = await checkLogin("admin", "123456");
    const result2 = await checkLogin("admin", "12346");

    console.log(result1);
    console.log(result2);
}

login();
//-----------------------------------------------------------

async function checkLogin(username, password) {
    await new Promise(resolve => setTimeout(resolve, 2000));

    return username === "admin" && password === "123456"
        ? "Login Success"
        : "Login Failed";
}

async function main() {
    console.log(await checkLogin("admin", "123456"));
    console.log(await checkLogin("admin", "12346"));
}

main();