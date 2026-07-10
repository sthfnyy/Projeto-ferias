async function carregar_historico() {
    let resposta = await fetch(url_api + "/measurements");
    let lista_de_medidas = await resposta.json();
    
    let corpo_tabela = document.getElementById("corpo_tabela");
    corpo_tabela.innerHTML = "";
    
    let tamanho = lista_de_medidas.length;
    
    for (let indice = 0; indice < tamanho; indice = indice + 1) {
        let registro = lista_de_medidas[indice];
        
        let linha = document.createElement("tr");
        linha.style.borderBottom = "1px solid #334155";
        
        linha.innerHTML = "<td>" + registro.date + "</td>" +
                          "<td>" + registro.weight + " kg</td>" +
                          "<td>" + registro.waist + " cm</td>" +
                          "<td>" + registro.abdomen + " cm</td>";
        
        corpo_tabela.appendChild(linha);
    }
}

carregar_historico();