/**
 * A[l]titude - Centralizador de Dados de Produtos
 * A lista é preenchida pelos arquivos individuais em data/produtos/...
 */

window.produtos = {
    lista: []
};

/**
 * Função global para que cada arquivo de produto (ex: tenis.js)
 * adicione seu conteúdo à lista principal automaticamente.
 */
window.adicionarProduto = function(produto) {
    window.produtos.lista.push(produto);
};

