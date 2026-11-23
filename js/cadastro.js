
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailStep = document.getElementById("email-step");
const passwordStep = document.getElementById("password-step");

const continueButton = document.getElementById("continue-btn");
const changeEmailButton = document.getElementById("change-email");

const selectedEmail = document.getElementById("selected-email");
const loginMessage = document.getElementById("login-message");

// AVANÇAR PARA A SENHA

continueButton.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (!emailInput.checkValidity() || email === "") {
        loginMessage.textContent = "Digite um e-mail válido.";
        return;
    }

    selectedEmail.textContent = email;

    emailStep.classList.remove("active");
    passwordStep.classList.add("active");

    loginMessage.textContent = "";
});

// ALTERAR E-MAIL

changeEmailButton.addEventListener("click", () => {
    passwordStep.classList.remove("active");
    emailStep.classList.add("active");

    passwordInput.value = "";
    loginMessage.textContent = "";
});

// MOSTRAR OU OCULTAR SENHA

document.getElementById("toggle-password").addEventListener("click", () => {
    const mostrar = passwordInput.type === "password";

    passwordInput.type = mostrar ? "text" : "password";

    document.querySelector("#toggle-password span").textContent =
        mostrar ? "visibility_off" : "visibility";
});

// LOGIN

document.getElementById("login-form").addEventListener("submit", async (event) => {
    event.preventDefault();

    const supabaseClient = window.supabaseClient;

    if (!supabaseClient) {
        loginMessage.textContent = "A conexão com o login ainda não foi configurada.";
        return;
    }

    loginMessage.textContent = "Verificando dados...";

    const { error } = await supabaseClient.auth.signInWithPassword({
        email: emailInput.value.trim(),
        password: passwordInput.value
    });

    if (error) {
        loginMessage.textContent = "E-mail ou senha incorretos.";
        return;
    }

    window.location.href = "fifth.html";
});

// RECUPERAR SENHA

document.getElementById("forgot-password").addEventListener("click", async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const supabaseClient = window.supabaseClient;

    if (!emailInput.checkValidity() || !email) {
        loginMessage.textContent = "Digite seu e-mail primeiro.";
        return;
    }

    if (!supabaseClient) {
        loginMessage.textContent = "A conexão com o login ainda não foi configurada.";
        return;
    }

    const { error } = await supabaseClient.auth.resetPasswordForEmail(email);

    loginMessage.textContent = error
        ? "Não foi possível enviar o e-mail."
        : "Confira seu e-mail para redefinir a senha.";
});

// GOOGLE

document.getElementById("google-login").addEventListener("click", async () => {
    const supabaseClient = window.supabaseClient;

    if (!supabaseClient) {
        loginMessage.textContent = "A conexão com o login ainda não foi configurada.";
        return;
    }

    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: window.location.origin + "/fifth.html"
        }
    });

    if (error) {
        loginMessage.textContent = "Não foi possível entrar com o Google.";
    }
});
