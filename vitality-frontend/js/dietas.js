// ---------------------------------------------------------
// FUNÇÃO 1: LISTAR TODAS AS DIETAS E DESENHAR NA TELA
// ---------------------------------------------------------
async function carregar_todas_as_dietas() {
    let resposta = await fetch(url_api + "/diets");
    let lista_de_dietas = await resposta.json();
    
    let div_lista = document.getElementById("lista_de_dietas_cadastradas");
    // Limpa a tela antes de desenhar a nova lista
    div_lista.innerHTML = ""; 
    
    let tamanho_da_lista = lista_de_dietas.length;
    
    // Percorre a lista elemento por elemento
    for (let indice = 0; indice < tamanho_da_lista; indice = indice + 1) {
        let dieta_atual = lista_de_dietas[indice];
        
        // Monta o visual do card
        let card = document.createElement("div");
        card.className = "card";
        
        let titulo = "<h3>" + dieta_atual.name + "</h3>";
        if (dieta_atual.is_active == true) {
            titulo = "<h3>" + dieta_atual.name + " <span class='badge-ativa'>ATIVA</span></h3>";
        }
        
        let detalhes = "<p><strong>Data de Início:</strong> " + dieta_atual.start_date + "</p>";
        let macros = "<p><strong>Macros:</strong> " + dieta_atual.daily_calories + " kcal (P: " + dieta_atual.macro_protein + "g | C: " + dieta_atual.macro_carb + "g | G: " + dieta_atual.macro_fat + "g)</p>";
        
        let botao_html = "";
        // Se a dieta estiver desativada, cria o botão para ativar
        if (dieta_atual.is_active == false) {
            botao_html = "<button class='acao' onclick='ativar_dieta_especifica(" + dieta_atual.id + ")'>Definir como Ativa</button>";
        }
        
        // Injeta o HTML dentro do card e adiciona na tela
        card.innerHTML = titulo + detalhes + macros + botao_html;
        div_lista.appendChild(card);
    }
}


// ---------------------------------------------------------
// FUNÇÃO 2: ATIVAR UMA DIETA ESPECÍFICA (MÉTODO PATCH)
// ---------------------------------------------------------
async function ativar_dieta_especifica(id_da_dieta) {
    let url_patch = url_api + "/diets/" + id_da_dieta + "/activate";
    
    // Dispara a requisição de alteração no banco
    await fetch(url_patch, { method: "PATCH" });
    
    // Após a alteração, chama a função de listar novamente para atualizar o visual
    carregar_todas_as_dietas();
}


// ---------------------------------------------------------
// FUNÇÃO 3: CADASTRAR NOVA DIETA (MÉTODO POST)
// ---------------------------------------------------------
async function cadastrar_nova_dieta() {
    // Captura os valores digitados nas caixas de texto
    let valor_nome = document.getElementById("input_nome").value;
    let valor_calorias = parseInt(document.getElementById("input_calorias").value);
    let valor_proteina = parseInt(document.getElementById("input_proteina").value);
    let valor_carbo = parseInt(document.getElementById("input_carbo").value);
    let valor_gordura = parseInt(document.getElementById("input_gordura").value);
    let valor_descricao = document.getElementById("input_descricao").value;
    let valor_data = document.getElementById("input_data").value;

    // Monta o pacote de dados (JSON) idêntico ao que testamos no Swagger
    let pacote_de_dados = {
        name: valor_nome,
        daily_calories: valor_calorias,
        macro_protein: valor_proteina,
        macro_carb: valor_carbo,
        macro_fat: valor_gordura,
        description_markdown: valor_descricao,
        start_date: valor_data,
        is_active: false
    };

    // Prepara a requisição
    let configuracao_requisicao = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(pacote_de_dados)
    };

    // Envia para a API
    let resposta = await fetch(url_api + "/diets/", configuracao_requisicao);

    // Valida se o servidor retornou código de sucesso (200 ou 201)
    if (resposta.status == 200 || resposta.status == 201) {
        document.getElementById("mensagem_retorno").innerText = "Protocolo cadastrado com sucesso!";
        
        // Limpa os campos após o sucesso
        document.getElementById("input_nome").value = "";
        document.getElementById("input_descricao").value = "";
        
        // Atualiza a listagem na parte de baixo da tela
        carregar_todas_as_dietas();
        
        // Apaga a mensagem verde após 3 segundos
        setTimeout(function() {
            document.getElementById("mensagem_retorno").innerText = "";
        }, 3000);
    } else {
        document.getElementById("mensagem_retorno").innerText = "Erro ao cadastrar. Verifique os campos.";
        document.getElementById("mensagem_retorno").style.color = "red";
    }
}

// Inicia o carregamento da lista assim que o usuário abre a página
carregar_todas_as_dietas();