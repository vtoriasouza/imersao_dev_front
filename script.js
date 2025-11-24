let cardContainer = document.querySelector(".card-container");
let searchInput = document.querySelector("#searchInput");
let botaoBusca = document.querySelector("#botao-busca");

let dados = [];

// Adiciona um "ouvinte" de evento para o clique no botão de busca
botaoBusca.addEventListener("click", buscar);

// Carrega os dados iniciais quando a página é carregada
carregarDados();

async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados); // Exibe todos os cards inicialmente
}

function buscar() {
    const termoBusca = searchInput.value.toLowerCase();

    // Filtra o array de dados com base no termo pesquisado
    const dadosFiltrados = dados.filter(dado => {
        const nome = dado.name.toLowerCase();
        const descricao = dado.descricao.toLowerCase();
        return nome.includes(termoBusca) || descricao.includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos

    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}">Saiba mais</a>
        `;

        cardContainer.appendChild(article);
    }
}