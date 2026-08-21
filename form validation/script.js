const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const submit = document.getElementById("btn");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    checkInputs();
});

const checkInputs = () => {
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const confirmPasswordValue = confirmPassword.value.trim();  

    // Username check
    if (usernameValue === "") {
        setError(username, "Username is required");
    } else {
        setSuccess(username);
    }

    // Password check
    if (passwordValue === "") {
        setError(password, "Password is required");
    } else if (passwordValue.length < 8) {
        setError(password, "Password must be at least 8 characters");
    } else {
        setSuccess(password);
    }

    // Confirm password check
    if (confirmPasswordValue === "") {
        setError(confirmPassword, "Please confirm your password");
    } else if (passwordValue !== confirmPasswordValue) {
        setError(confirmPassword, "Passwords do not match");
    } else {
        setSuccess(confirmPassword);
    }

    // Email check
    if (emailValue === "") {
        setError(email, "Email is required");
    } else if (!isEmail(emailValue)) {
        setError(email, "Provide a valid email address");
    } else {
        setSuccess(email);
    }
}

// Helper function to check if email is valid
const isEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
}

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = message;   
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}

const setSuccess = (element) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = '';   
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
}
