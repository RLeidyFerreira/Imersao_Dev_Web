let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector(".search-container input");
let dados = [];

async function carregarDados() {
    try {
        let resposta = await fetch("data.json");
        if (!resposta.ok) throw new Error('Erro ao carregar dados');
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (erro) {
        console.error('Erro:', erro);
        cardContainer.innerHTML = '<p>Erro ao carregar as artes marciais.</p>';
    }
}


function iniciarBusca() {
    const termoBusca = campoBusca.value.toLowerCase();

    if (termoBusca.length === 0) {
        renderizarCards(dados);
        return;
    }

    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados){
        let article = document.createElement("article");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
        <p>${dado.descrição}</p> 
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
    
 }

carregarDados(); // Carrega os dados assim que a página é aberta
