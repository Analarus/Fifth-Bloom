
// const emailInput = document.getElementById("email");
// const passwordInput = document.getElementById("password");

// const emailStep = document.getElementById("email-step");
// const passwordStep = document.getElementById("password-step");

// const continueButton = document.getElementById("continue-btn");
// const changeEmailButton = document.getElementById("change-email");

// const selectedEmail = document.getElementById("selected-email");
// const loginMessage = document.getElementById("login-message");

// // AVANÇAR PARA A SENHA

// continueButton.addEventListener("click", () => {
//     const email = emailInput.value.trim();

//     if (!emailInput.checkValidity() || email === "") {
//         loginMessage.textContent = "Digite um e-mail válido.";
//         return;
//     }

//     selectedEmail.textContent = email;

//     emailStep.classList.remove("active");
//     passwordStep.classList.add("active");

//     loginMessage.textContent = "";
// });

// // ALTERAR E-MAIL

// changeEmailButton.addEventListener("click", () => {
//     passwordStep.classList.remove("active");
//     emailStep.classList.add("active");

//     passwordInput.value = "";
//     loginMessage.textContent = "";
// });

// // MOSTRAR OU OCULTAR SENHA

// document.getElementById("toggle-password").addEventListener("click", () => {
//     const mostrar = passwordInput.type === "password";

//     passwordInput.type = mostrar ? "text" : "password";

//     document.querySelector("#toggle-password span").textContent =
//         mostrar ? "visibility_off" : "visibility";
// });

// // LOGIN

// document.getElementById("login-form").addEventListener("submit", async (event) => {
//     event.preventDefault();

//     const supabaseClient = window.supabaseClient;

//     if (!supabaseClient) {
//         loginMessage.textContent = "A conexão com o login ainda não foi configurada.";
//         return;
//     }

//     loginMessage.textContent = "Verificando dados...";

//     const { error } = await supabaseClient.auth.signInWithPassword({
//         email: emailInput.value.trim(),
//         password: passwordInput.value
//     });

//     if (error) {
//         loginMessage.textContent = "E-mail ou senha incorretos.";
//         return;
//     }

//     window.location.href = "fifth.html";
// });

// // RECUPERAR SENHA

// document.getElementById("forgot-password").addEventListener("click", async (event) => {
//     event.preventDefault();

//     const email = emailInput.value.trim();
//     const supabaseClient = window.supabaseClient;

//     if (!emailInput.checkValidity() || !email) {
//         loginMessage.textContent = "Digite seu e-mail primeiro.";
//         return;
//     }

//     if (!supabaseClient) {
//         loginMessage.textContent = "A conexão com o login ainda não foi configurada.";
//         return;
//     }

//     const { error } = await supabaseClient.auth.resetPasswordForEmail(email);

//     loginMessage.textContent = error
//         ? "Não foi possível enviar o e-mail."
//         : "Confira seu e-mail para redefinir a senha.";
// });

// // GOOGLE

// document.getElementById("google-login").addEventListener("click", async () => {
//     const supabaseClient = window.supabaseClient;

//     if (!supabaseClient) {
//         loginMessage.textContent = "A conexão com o login ainda não foi configurada.";
//         return;
//     }

//     const { error } = await supabaseClient.auth.signInWithOAuth({
//         provider: "google",
//         options: {
//             redirectTo: window.location.origin + "/fifth.html"
//         }
//     });

//     if (error) {
//         loginMessage.textContent = "Não foi possível entrar com o Google.";
//     }
// });

const form = document.getElementById("register-form");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");
const message = document.getElementById("register-message");

// MOSTRAR OU OCULTAR SENHA

document.querySelectorAll(".toggle-password").forEach((button) => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);
        const mostrar = input.type === "password";

        input.type = mostrar ? "text" : "password";
        button.querySelector("span").textContent =
            mostrar ? "visibility_off" : "visibility";
    });
});

// TRADUZ OS ERROS DO SUPABASE

function traduzirErro(error) {
    const texto = (error.message || "").toLowerCase();

    if (texto.includes("signups are disabled") || texto.includes("signups not allowed")) {
        return "O cadastro por e-mail está desativado no Supabase. Ative em Authentication > Sign In / Providers > Email.";
    }
    if (texto.includes("already") || texto.includes("registered")) {
        return "Este e-mail já está cadastrado.";
    }
    if (texto.includes("password")) {
        return "A senha não atende aos requisitos (mínimo de 6 caracteres).";
    }
    if (texto.includes("rate limit") || error.status === 429) {
        return "Muitas tentativas. Aguarde alguns minutos e tente de novo.";
    }
    if (texto.includes("invalid") && texto.includes("email")) {
        return "O e-mail informado é inválido.";
    }
    return "Não foi possível criar a conta. Tente novamente.";
}

// CADASTRO

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmar = confirmInput.value;

    if (!nome) {
        message.textContent = "Digite seu nome completo.";
        return;
    }

    if (!email || !emailInput.checkValidity()) {
        message.textContent = "Digite um e-mail válido.";
        return;
    }

    if (password.length < 6) {
        message.textContent = "A senha deve ter pelo menos 6 caracteres.";
        return;
    }

    if (password !== confirmar) {
        message.textContent = "As senhas não coincidem.";
        return;
    }

    const supabaseClient = window.supabaseClient;

    if (!supabaseClient) {
        message.textContent = "A conexão com o cadastro ainda não foi configurada.";
        return;
    }

    message.textContent = "Criando sua conta...";

    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            data: { nome },
            emailRedirectTo: window.location.origin + "/login.html"
        }
    });

    if (error) {
        console.error("Erro Supabase:", error.status, error.message);
        message.textContent = traduzirErro(error);
        return;
    }

    // Supabase devolve usuário sem identidades quando o e-mail já existe
    if (data.user && data.user.identities && data.user.identities.length === 0) {
        message.textContent = "Este e-mail já está cadastrado.";
        return;
    }

    // Se a confirmação de e-mail estiver ativa, não há sessão ainda
    if (!data.session) {
        message.textContent = "Conta criada! Confirme seu e-mail para entrar.";
        form.reset();
        return;
    }

    window.location.href = "./index.html";
});

// GOOGLE

document.getElementById("google-register").addEventListener("click", async () => {
    const supabaseClient = window.supabaseClient;

    if (!supabaseClient) {
        message.textContent = "A conexão com o cadastro ainda não foi configurada.";
        return;
    }

    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: window.location.origin + "./index.html"
        }
    });

    if (error) {
        console.error("Erro Google:", error.status, error.message);
        message.textContent = "Não foi possível entrar com o Google. Verifique se o provedor está ativado no Supabase.";
    }
});