
// Verifica se estamos na página de login
const formLogin = document.getElementById("formLogin");

if (formLogin) {

    formLogin.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;
        const mensagem = document.getElementById("mensagem");

        // Validação básica
        if (!email || !senha) {
            mensagem.textContent = "Preencha todos os campos.";
            return;
        }

        if (senha.length < 6) {
            mensagem.textContent = "A senha deve ter pelo menos 6 caracteres.";
            return;
        }

        // Obtém o nome a partir do e-mail
        let nome = email
            .split("@")[0]
            .replace(/[._-]/g, " ");

        nome = nome
            .split(" ")
            .filter(palavra => palavra.length > 0)
            .map(palavra =>
                palavra.charAt(0).toUpperCase() +
                palavra.slice(1).toLowerCase()
            )
            .join(" ");

        // Simula autenticação frontend
        localStorage.setItem("usuarioLogado", "true");
        localStorage.setItem("nomeUsuario", nome);
        localStorage.setItem("emailUsuario", email);

        // Redireciona para boas-vindas
        window.location.href = "bem-vindo.html";

    });

}


// Verifica se estamos na página de boas-vindas
const nomeUsuario = document.getElementById("nomeUsuario");

if (nomeUsuario) {

    // Verifica se existe usuário autenticado
    const usuarioLogado = localStorage.getItem("usuarioLogado");

    if (usuarioLogado !== "true") {
        window.location.href = "login.html";
    } else {

        const nome = localStorage.getItem("nomeUsuario");

        nomeUsuario.textContent = nome || "Usuário";

    }

}


// Função para sair do sistema
function sairSistema() {

    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("nomeUsuario");
    localStorage.removeItem("emailUsuario");

    window.location.href = "login.html";

}


// Recuperação de senha (simulação)
const esqueciSenha = document.getElementById("esqueciSenha");

if (esqueciSenha) {

    esqueciSenha.addEventListener("click", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();

        if (!email) {
            alert("Digite seu e-mail para solicitar a recuperação de senha.");
            document.getElementById("email").focus();
            return;
        }

        alert(
            "Solicitação registrada para o e-mail: " + email +
            "\n\nA recuperação de senha estará disponível após a integração com o backend."
        );

    });

}
