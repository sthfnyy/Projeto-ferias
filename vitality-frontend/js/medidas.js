async function salvar_medidas() {
    let dados = {
        date: document.getElementById("input_data").value,
        weight: parseFloat(document.getElementById("input_peso").value),
        waist: parseFloat(document.getElementById("input_cintura").value),
        abdomen: parseFloat(document.getElementById("input_abdomen").value)
    };

    let resposta = await fetch(url_api + "/measurements/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });

    if (resposta.ok) {
        document.getElementById("msg_feedback").innerText = "✅ Registro salvo com sucesso!";
        document.getElementById("msg_feedback").style.color = "#34D399";
    } else {
        document.getElementById("msg_feedback").innerText = "❌ Erro ao salvar.";
        document.getElementById("msg_feedback").style.color = "red";
    }
}