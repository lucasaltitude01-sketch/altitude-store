/**
 * A[l]titude - Footer Module
 */

window.FooterModule = {
    init() {
        this.atualizarAno();
    },

    atualizarAno() {
        // Tenta o span dedicado (se existir), senão busca o parágrafo de copyright
        const spanAno = document.getElementById('footerYear');
        if (spanAno) {
            spanAno.textContent = new Date().getFullYear();
            return;
        }

        // Fallback: atualiza o texto do parágrafo de copyright diretamente
        const footerBottom = document.querySelector('.footer-bottom-container p');
        if (footerBottom) {
            footerBottom.innerHTML = footerBottom.innerHTML.replace(
                //d{4}/,
                new Date().getFullYear()
            );
        }
    }
};

