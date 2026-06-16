/**
 * A[l]titude - Centralizador de Dados de Posts
 * Inicializa a estrutura que os arquivos individuais irão preencher.
 */

window.posts = {
    lista: []
};

/**
 * Função global para que cada arquivo de post (ex: 01.js)
 * consiga adicionar seu conteúdo à lista principal automaticamente.
 */
window.adicionarPost = function(post) {
    window.posts.lista.push(post);
};

// postsData como getter para sempre refletir a lista atualizada
Object.defineProperty(window, 'postsData', {
    get: function() { return window.posts.lista; },
    configurable: true
});

