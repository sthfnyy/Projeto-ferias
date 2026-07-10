async function carregar_dieta_vigente() {
    // 1. Busca os dados no servidor backend FastAPI
    let resposta = await fetch(url_api + "/diets");
    let lista_de_dietas = await resposta.json();
    
    let dieta_ativa = null;
    let tamanho_da_lista = lista_de_dietas.length;
    
    // 2. Percorre a lista manualmente, item por item, procurando a dieta ativa
    for (let indice = 0; indice < tamanho_da_lista; indice = indice + 1) {
        if (lista_de_dietas[indice].is_active == true) {
            dieta_ativa = lista_de_dietas[indice];
        }
    }
    
    // 3. Seleciona o elemento HTML onde vamos injetar o texto
    let card_vigente = document.getElementById("card_dieta_vigente");
    
    // 4. Se encontrou a dieta ativa, monta o texto na tela
    if (dieta_ativa != null) {
        card_vigente.innerHTML = "<h3>🍏 " + dieta_ativa.name + " <span class='badge-ativa'>ATIVA</span></h3>" +
                                 "<p><strong>Calorias:</strong> " + dieta_ativa.daily_calories + " kcal</p>" +
                                 "<p><strong>Proteínas:</strong> " + dieta_ativa.macro_protein + "g | " +
                                 "<strong>Carboidratos:</strong> " + dieta_ativa.macro_carb + "g | " +
                                 "<strong>Gorduras:</strong> " + dieta_ativa.macro_fat + "g</p>" +
                                 "<hr><p>" + dieta_ativa.description_markdown + "</p>";
    } else {
        // Se a variável continuou nula, exibe o aviso
        card_vigente.innerHTML = "<h3>Nenhum protocolo alimentar marcado como ativo no momento.</h3>";
    }
}

// Executa a função assim que o arquivo for carregado pelo navegador
carregar_dieta_vigente();