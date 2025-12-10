console.log("js no ar")

function mudarTela(idDaSection) {
// criando uma função que vai ser chamada toda vez que clicarmos nos items como "inicio" ou "login"

    // 1. Esconde todas as sections
    const secoes = document.querySelectorAll(".section");
    secoes.forEach(secao => secao.classList.remove("active"));
    // cria uma constante que vai pegar todas as sections e vai remover a classe "active" delas

    // 2. Mostra só a section desejada
    const secaoAlvo = document.getElementById(idDaSection);
    secaoAlvo.classList.add("active");
    // vai adicionar "active" nas sections para assim aparecerem
}
