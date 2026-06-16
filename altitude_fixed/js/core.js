/**
 * A[l]titude - Core Engine
 * Funções utilitárias globais utilizadas por vários módulos.
 */

const UICore = {
    buildProductCardHtml(prod) {
        const estrelas = this.renderStars(prod.avaliacao || 0);
        return `
            <div class="product-card">
                <img src="${"/images/" + prod.imagem || 'images/favicon.png'}" alt="${prod.nome}" loading="lazy">
                <div class="product-info">
                    <h3>${prod.nome}</h3>
                    <p class="rating">${estrelas} (${prod.avaliacao || '—'})</p>
                    <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:1rem;">${prod.descricaoCurta || ''}</p>
                    <button class="btn-detalhes" data-id="${prod.id}">Ver Detalhes</button>
                </div>
            </div>
        `;
    },

    renderStars(rating) {
        const full = Math.floor(rating);
        const half = (rating % 1) >= 0.5;
        let stars = '★'.repeat(full);
        if (half) stars += '½';
        const empty = 5 - full - (half ? 1 : 0);
        stars += '☆'.repeat(empty);
        return stars;
    }
};

window.UICore = UICore;

/**
 * Sistema de Injeção de Componentes HTML
 */
window.carregarComponente = function(id, caminho) {
    const container = document.getElementById(id);
    if (!container) return;

    fetch(caminho)
        .then(response => {
            if (!response.ok) throw new Error(`Erro ao carregar ${caminho}: ${response.status}`);
            return response.text();
        })
        .then(data => {
            container.innerHTML = data;
            const evento = new CustomEvent('componenteCarregado', { detail: { id: id } });
            document.dispatchEvent(evento);
        })
        .catch(err => console.error('[Core] Erro na injeção de componente:', err));
};

