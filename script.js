function normalizar(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

const campoBusca = document.getElementById("campoBusca");
const botaoBuscar = document.getElementById("botaoBuscar");
const listaCuriosidades = document.getElementById("listaCuriosidades");
const mensagemBusca = document.getElementById("mensagemBusca");
const formCuriosidade = document.getElementById("formCuriosidade");
const mensagemAdicionar = document.getElementById("mensagemAdicionar");

function criarCartao(titulo, explicacao) {
    const cartao = document.createElement("div");
    cartao.className = "curiosidade";

    const detalhes = document.createElement("details");
    const resumo = document.createElement("summary");
    const paragrafo = document.createElement("p");

    resumo.textContent = titulo;
    paragrafo.textContent = explicacao;

    detalhes.appendChild(resumo);
    detalhes.appendChild(paragrafo);
    cartao.appendChild(detalhes);
    return cartao;
}

function carregarCuriosidadesSalvas() {
    const salvas = JSON.parse(localStorage.getItem("curiosidadesExtras") || "[]");
    salvas.forEach(item => {
        listaCuriosidades.appendChild(criarCartao(item.titulo, item.explicacao));
    });
}

function buscarCuriosidades() {
    const termo = normalizar(campoBusca.value.trim());
    const cartoes = listaCuriosidades.querySelectorAll(".curiosidade");
    let encontrados = 0;

    cartoes.forEach(cartao => {
        const corresponde = normalizar(cartao.textContent).includes(termo);
        cartao.hidden = !corresponde;
        if (corresponde) encontrados++;
    });

    if (!termo) {
        mensagemBusca.textContent = "Mostrando todas as curiosidades.";
    } else if (encontrados === 0) {
        mensagemBusca.textContent = "Nenhuma curiosidade encontrada.";
    } else {
        mensagemBusca.textContent = encontrados + " curiosidade(s) encontrada(s).";
    }
}

botaoBuscar.addEventListener("click", buscarCuriosidades);
campoBusca.addEventListener("input", buscarCuriosidades);

formCuriosidade.addEventListener("submit", event => {
    event.preventDefault();

    const titulo = document.getElementById("novaPergunta").value.trim();
    const explicacao = document.getElementById("novaResposta").value.trim();

    if (!titulo || !explicacao) {
        mensagemAdicionar.textContent = "Preencha o título e a explicação.";
        return;
    }

    const salvas = JSON.parse(localStorage.getItem("curiosidadesExtras") || "[]");
    salvas.push({ titulo, explicacao });
    localStorage.setItem("curiosidadesExtras", JSON.stringify(salvas));

    listaCuriosidades.appendChild(criarCartao(titulo, explicacao));
    formCuriosidade.reset();
    mensagemAdicionar.textContent = "Curiosidade adicionada com sucesso!";
    buscarCuriosidades();
});

carregarCuriosidadesSalvas();
