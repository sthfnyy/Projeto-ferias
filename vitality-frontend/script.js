// URL do nosso servidor backend (FastAPI)
const url_api = "http://localhost:8000/api";

// Função simples para alternar entre as abas visuais
function mudar_tela(id_da_tela) {
    // Primeiro, esconde todas as telas
    let todas_as_telas = document.getElementsByClassName("tela");
    for (let indice = 0; indice < todas_as_telas.length; indice = indice + 1) {
        todas_as_telas[indice].classList.remove("tela-ativa");
    }
    
    // Depois, mostra apenas a tela solicitada
    document.getElementById(id_da_tela).classList.add("tela-ativa");
    
    // Se abriu a tela de dietas, puxa os dados atualizados do banco
    if (id_da_tela == "tela_dietas") {
        carregar_todas_as_dietas();
    } else if (id_da_tela == "tela_dashboard") {
        carregar_dieta_vigente();
    }
}

// Busca a dieta ativa para o Dashboard
async function carregar_dieta_vigente() {
    let resposta = await fetch(url_api + "/diets");
    let lista_de_dietas = await resposta.json();
    
    let dieta_ativa = null;
    
    // Percorre a lista manualmente procurando quem tem is_active == true
    for (let indice = 0; indice < lista_de_dietas.length; indice = indice + 1) {
        if (lista_de_dietas[indice].is_active == true) {
            dieta_ativa = lista_de_dietas[indice];
        }
    }
    
    let card_vigente = document.getElementById("card_dieta_vigente");
    
    if (dieta_ativa != null) {
        card_vigente.innerHTML = "<h3>🍏 " + dieta_ativa.name + " <span class='badge-ativa'>ATIVA</span></h3>" +
                                 "<p><strong>Calorias:</strong> " + dieta_ativa.daily_calories + " kcal</p>" +
                                 "<p><strong>Proteínas:</strong> " + dieta_ativa.macro_protein + "g</p>" +
                                 "<p><strong>Carboidratos:</strong> " + dieta_ativa.macro_carb + "g</p>" +
                                 "<p><strong>Gorduras:</strong> " + dieta_ativa.macro_fat + "g</p>";
    } else {
        card_vigente.innerHTML = "<h3>Nenhum protocolo ativo no momento.</h3>";
    }
}

// Busca o histórico de dietas para a aba "Gerenciar Dietas"
async function carregar_todas_as_dietas() {
    let resposta = await fetch(url_api + "/diets");
    let lista_de_dietas = await resposta.json();
    
    let div_lista = document.getElementById("lista_de_dietas_cadastradas");
    div_lista.innerHTML = ""; // Limpa a tela antes de desenhar
    
    // Laço de repetição desenhando card por card
    for (let indice = 0; indice < lista_de_dietas.length; indice = indice + 1) {
        let dieta = lista_de_dietas[indice];
        
        let card = document.createElement("div");
        card.className = "card";
        
        let titulo = "<h3>" + dieta.name + "</h3>";
        if (dieta.is_active == true) {
            titulo = "<h3>" + dieta.name + " <span class='badge-ativa'>ATIVA</span></h3>";
        }
        
        let detalhes = "<p>Iniciada em: " + dieta.start_date + "</p>";
        
        // Se não for ativa, cria o botão para ativar
        let botao_html = "";
        if (dieta.is_active == false) {
            botao_html = "<button class='acao' onclick='ativar_dieta(" + dieta.id + ")'>Ativar este Protocolo</button>";
        }
        
        card.innerHTML = titulo + detalhes + botao_html;
        div_lista.appendChild(card);
    }
}

// Envia a requisição PATCH para o backend
async function ativar_dieta(id_da_dieta) {
    let url_patch = url_api + "/diets/" + id_da_dieta + "/activate";
    
    // Requisição assíncrona que não trava a tela do usuário
    await fetch(url_patch, { method: "PATCH" });
    
    // Após o banco de dados atualizar, recarregamos a lista na tela
    carregar_todas_as_dietas();
}

// Ao abrir o site pela primeira vez, carrega o dashboard
carregar_dieta_vigente();