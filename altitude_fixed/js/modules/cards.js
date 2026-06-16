/**
 * A[l]titude - Cards Module
 * Responsável pelos produtos em destaque e posts do blog na Home.
 */

window.CardsModule = {
    init() {
        this.renderProdutos('destaque');
        this.initFiltros();
        this.renderUltimasBlog();
    },

    renderProdutos(filtro) {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;

        const lista = window.produtos?.lista || [];

        // Filtra por tag (destaque, novidade, melhorAvaliacao)
        const filtrados = lista.filter(p =>
            Array.isArray(p.tags)
                ? p.tags.includes(filtro)
                : p.categoria?.toLowerCase() === filtro.toLowerCase()
        );

        if (filtrados.length === 0) {
            grid.innerHTML = `<p class="empty-msg">Nenhum produto encontrado nesta categoria.</p>`;
            return;
        }

        grid.innerHTML = filtrados.map(prod => `
    <div class="product-card">
        <div class="product-img-wrapper">
            <img src="/images/${"/images/" + prod.imagem}" alt="${prod.nome}" loading="lazy">
        </div>
        <div class="product-info">
            <h3>${prod.nome}</h3>
            <p class="product-price">R$ ${prod.preco?.toFixed(2) || '0,00'}</p>
            <button class="btn-add-cart" onclick="alert('Produto adicionado!')">Comprar</button>
        </div>
    </div>
`).join('');
    },

    initFiltros() {
        const botoes = document.querySelectorAll('.products-banner .filter-btn');
        botoes.forEach(btn => {
            btn.addEventListener('click', (e) => {
                botoes.forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.renderProdutos(e.currentTarget.getAttribute('data-filter'));
            });
        });
    },

    renderUltimasBlog() {
        const grid = document.getElementById('blogGrid');
        if (!grid) return;

        const lista = window.posts?.lista || [];

        if (lista.length === 0) {
            grid.innerHTML = `<p class="empty-msg">Nenhuma publicação recente encontrada.</p>`;
            return;
        }

        grid.innerHTML = lista.slice(0, 3).map(post => `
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

