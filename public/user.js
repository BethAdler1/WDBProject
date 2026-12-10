// public/user.js
//handles both registration and login
const API_BASE = "http://localhost:3001";
const POST_PAGE_URL = "/forms/post.html";

async function sendRequest(url, method, body) {
    const res = await fetch(`${API_BASE}${url}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || "Request failed");
    }
    return data;
}

const registerForm = document.getElementById("register-form")
if (registerForm) {
   registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const userPayload = {
            Name: document.getElementById("reg_username").value.trim(),
            Password: document.getElementById("reg_pswd").value,
            Email: document.getElementById("email").value.trim(),
            Phone: document.getElementById("phone").value.trim(),
            User_Type:
                document.getElementById("user_type").value.charAt(0).toUpperCase() +
                document.getElementById("user_type").value.slice(1)
        };
        try {
            const createdUser = await sendRequest("/users/register", "POST", userPayload);
            localStorage.setItem("loggedInUser", JSON.stringify(createdUser));
            window.location.href = POST_PAGE_URL;
        } catch (err) {
            alert(err.message);
        }
    });
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const usernameOrEmail = document.getElementById("username").value.trim();
        const loginPayload = {
            Name: usernameOrEmail,
            Email: usernameOrEmail,
            Password: document.getElementById("pswd").value
        };

        try {
            const loggedInUser = await sendRequest("/users/login", "POST", loginPayload);
            localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
            window.location.href = POST_PAGE_URL;
        } catch (err) {
            const errorSection = document.querySelector("#login-form .error-message");
            if (errorSection) {
                errorSection.innerText = err.message;
            } else {
                alert(err.message);
            }
        }
    });
}