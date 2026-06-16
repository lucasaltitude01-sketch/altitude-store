/**
 * A[l]titude - Products Module
 * Responsável pela listagem, filtros e busca de produtos (produtos.html).
 */

window.ProductsModule = {
    todosProdutos: [],

    init() {
        const grid = document.getElementById('allProductsGrid');
        if (!grid) return;

        this.todosProdutos = window.produtos?.lista || [];

        const urlParams = new URLSearchParams(window.location.search);
        const categoriaFiltro = urlParams.get('categoria');

        if (categoriaFiltro) {
            this.renderPorCategoria(categoriaFiltro);
        } else {
            this.renderGrid(this.todosProdutos);
        }

        this.initSearch();
    },

    renderGrid(lista) {
        const grid = document.getElementById('allProductsGrid');
        if (!grid) return;

        if (!lista || lista.length === 0) {
            grid.innerHTML = `<p class="empty-msg">Nenhum produto encontrado.</p>`;
            return;
        }

        grid.innerHTML = lista
            .map(prod => window.UICore.buildProductCardHtml(prod))
            .join('');
    },

    renderPorCategoria(categoria) {
        const filtrados = this.todosProdutos.filter(prod =>
            prod.categoria?.toLowerCase() === categoria.toLowerCase()
        );

        const pageTitle = document.querySelector('.page-title');
        if (pageTitle) {
            pageTitle.textContent = `Categoria: ${categoria.charAt(0).toUpperCase() + categoria.slice(1)}`;
        }

        this.renderGrid(filtrados);
    },

    initSearch() {
        const input = document.getElementById('headerSearchInput');
        if (!input) return;

        const executarBusca = () => {
            const termo = input.value.trim().toLowerCase();

            if (termo === '') {
                this.renderGrid(this.todosProdutos);
                const pageTitle = document.querySelector('.page-title');
                if (pageTitle) pageTitle.textContent = 'Todos os Produtos';
                return;
            }

            const resultados = this.todosProdutos.filter(prod =>
                prod.nome.toLowerCase().includes(termo) ||
                (prod.descricaoCurta || '').toLowerCase().includes(termo)
            );

            const pageTitle = document.querySelector('.page-title');
            if (pageTitle) pageTitle.textContent = `Resultados para: "${termo}"`;

            this.renderGrid(resultados);
        };

        input.addEventListener('input', executarBusca);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); executarBusca(); }
        });
    }
};

