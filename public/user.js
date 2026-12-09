//handles both registration and login
let registerForm = document.getElementById("register-form")
if (registerForm) {
    registerForm.addEventListener("submit", register(e))
}

function register(e) {
    e.preventDefault();
    let userName = document.getElementById("username").value
    let password = document.getElementById("pswd").value
    let email = document.getElementById("email").value
    let phone = document.getElementById("phone").value
    let userType = document.getElementById("user_type").value

    const user = {
        userName: userName,
        pswd: password,
        email: email,
        phone: phone,
        userType: userType
    }
    console.log(user)
}


let loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", login(e));
}

function login(e) {
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("pswd").value;

    const user = {
        userName: username,
        pswd: password
    }
    fetchData('/users/login', user, "POST")
    .then(data => {
        if(!data.message) {
            window.location.href = "index.html"
        }
    })
    .catch(err => {
        let errorSection = document.querySelector("#login-form .error-message")
        errorSection.innerText = err.message

    })
}