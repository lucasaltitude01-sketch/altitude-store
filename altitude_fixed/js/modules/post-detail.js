/**
 * A[l]titude - Post Detail Module
 * Renderiza um artigo na página post-template.html
 */

window.PostDetailModule = {
    init() {
        const params = new URLSearchParams(window.location.search);
        const postId  = params.get('id');

        if (!window.posts?.lista) return;

        const post = window.posts.lista.find(p => p.id == postId);

        if (post) {
            document.title = `${post.titulo} - A[l]titude`;

            const titleEl = document.getElementById('postTitle');
            const dateEl  = document.getElementById('postDate');
            const bodyEl  = document.getElementById('postBody');

            if (titleEl) titleEl.innerText = post.titulo;
            if (dateEl)  dateEl.innerText  = post.data || '';
            if (bodyEl)  bodyEl.innerHTML  = post.conteudo || '<p>Conteúdo não disponível.</p>';
        } else {
            const container = document.querySelector('.post-page-content');
            if (container) {
                container.innerHTML = `
                    <div class="container" style="max-width:800px; text-align:center; padding:5rem 0;">
                        <h1>Artigo não encontrado.</h1>
                        <a href="blog.html" style="color:var(--secondary)">← Voltar ao blog</a>
                    </div>`;
            }
        }
    }
};

