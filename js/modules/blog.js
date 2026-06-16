/**
 * A[l]titude - Blog Module
 * Responsável pela renderização da listagem completa de posts (blog.html).
 */

window.BlogModule = {
    init() {
        const grid = document.getElementById('allPostsGrid');
        if (!grid) return;

        const lista = window.posts?.lista || [];
        this.renderizar(lista);
    },

    renderizar(postsArray) {
        const grid = document.getElementById('allPostsGrid');

        if (!postsArray || postsArray.length === 0) {
            grid.innerHTML = '<p class="no-results">Nenhum post encontrado.</p>';
            return;
        }

        grid.innerHTML = postsArray.map(post => `
            <div class="blog-card">
                <div class="blog-card-img-wrapper">
                    <img src="${"/images/" + post.imagem || ''}" alt="${post.titulo}" loading="lazy">
                </div>
                <div class="blog-card-content">
                    <span class="blog-card-date">${post.data || ''}</span>
                    <h3>${post.titulo}</h3>
                    <p>${post.descricao || ''}</p>
                    <a href="post.html?id=${post.id}" class="btn-read-more">
                        Leia mais <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `).join('');
    }
};

