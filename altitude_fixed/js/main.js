/**
 * A[l]titude - Main Orchestrator
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log("[Main] Iniciando sistema A[l]titude...");

    // Escuta o evento de carregamento dos componentes injetados (header, footer)
    document.addEventListener('componenteCarregado', (e) => {
        if (e.detail.id === 'header-container') {
            window.HeaderModule?.init();
        }
        if (e.detail.id === 'footer-container') {
            window.FooterModule?.init();
        }
    });

    // SÓ INICIALIZA OS CARDS QUANDO OS DADOS ESTIVEREM PRONTOS
    document.addEventListener('dadosProntos', () => {
        console.log("[Main] Dados prontos detectados. Renderizando componentes...");
        
        if (document.getElementById('allPostsGrid'))    window.BlogModule?.init();
        if (document.getElementById('allProductsGrid')) window.ProductsModule?.init();
        if (document.getElementById('postContent'))     window.ArticleModule?.init();
        if (document.getElementById('postBody'))        window.PostDetailModule?.init();
        if (document.getElementById('productsGrid'))    window.CardsModule?.init();
    });

    if (document.querySelector('.modal')) window.ModalModule; // Auto-inicializa via DOM

    window.UIModule?.notificar("Sistema pronto.");
});

