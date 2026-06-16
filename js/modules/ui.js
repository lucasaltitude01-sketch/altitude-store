/**
 * A[l]titude - UI Module
 * Utilitários de interface reutilizáveis.
 */

window.UIModule = {
    setLoading(elementId, carregando = true) {
        const container = document.getElementById(elementId);
        if (!container) return;

        if (carregando) {
            container.innerHTML = `<div class="loader" style="text-align:center; padding:3rem; color:var(--text-muted); font-family:'Montserrat',sans-serif;">Carregando...</div>`;
        }
    },

    notificar(mensagem, tipo = 'info') {
        const prefix = `[UIModule - ${tipo.toUpperCase()}]`;
        if (tipo === 'erro') {
            console.error(`${prefix} ${mensagem}`);
        } else {
            console.log(`${prefix} ${mensagem}`);
        }
    }
};

