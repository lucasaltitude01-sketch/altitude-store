/**
 * A[l]titude - Article Module
 * Renderiza um artigo completo na página post.html
 */

window.ArticleModule = {
    init() {
        const urlParams = new URLSearchParams(window.location.search);
        const postId    = parseInt(urlParams.get('id'));
        const container = document.getElementById('postContent');

        if (!container) return;

        if (!postId || !window.posts?.lista) {
            container.innerHTML = '<p>Erro ao carregar o artigo.</p>';
            return;
        }

        const post = window.posts.lista.find(p => p.id === postId);

        if (!post) {
            container.innerHTML = '<p>Artigo não encontrado. <a href="blog.html">← Voltar ao blog</a></p>';
            return;
        }

        // Atualiza título e meta description da página
        document.title = `${post.titulo} | A[l]titude`;
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute('content', post.resumo || post.descricao || '');

        container.innerHTML = `
            <div class="post-header">
                ${"/images/" + post.imagem ? `<img src="${"/images/" + post.imagem}" alt="${post.titulo}" loading="lazy">` : ''}
                <h1>${post.titulo}</h1>
                <div class="post-meta">${post.data || ''}</div>
            </div>
            <div class="post-content">${post.conteudo || '<p>Conteúdo não disponível.</p>'}</div>
            <a href="blog.html" class="back-to-blog">← Voltar ao blog</a>
        `;
    }
};

