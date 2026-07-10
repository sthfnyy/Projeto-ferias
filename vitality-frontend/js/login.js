async function fazer_login() {
    let email = document.getElementById("input_email").value;
    let senha = document.getElementById("input_senha").value;

    let dados = { email: email, password: senha };

    // Requisição para validar o login
    let resposta = await fetch(url_api + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });

    if (resposta.ok) {
        document.getElementById("msg_login").innerText = "Redirecionando...";
        window.location.href = "index.html"; // Redireciona para o Dashboard
    } else {
        document.getElementById("msg_login").innerText = "Email ou senha incorretos.";
        document.getElementById("msg_login").style.color = "red";
    }
}