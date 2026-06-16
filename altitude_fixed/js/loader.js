/**
 * A[l]titude - Loader Automático com Contador de Carregamento
 */
(function() {
    function carregarArquivos(lista, callbackAoTerminar) {
        if (lista.length === 0) {
            callbackAoTerminar();
            return;
        }

        let carregados = 0;
        lista.forEach(src => {
            const script = document.createElement('script');
            script.src = src;
            script.async = false;
            
            script.onload = () => {
                carregados++;
                if (carregados === lista.length) {
                    callbackAoTerminar();
                }
            };

            script.onerror = () => {
                console.error(`[Loader] Erro ao carregar script: ${src}`);
                carregados++;
                if (carregados === lista.length) callbackAoTerminar();
            };

            document.head.appendChild(script);
        });
    }

    const manifestScript = document.createElement('script');
    manifestScript.src = 'data/manifest.js';
    
    manifestScript.onload = () => {
        if (window.manifest) {
            const todosOsPosts = window.manifest.posts || [];
            const todosOsProdutos = window.manifest.produtos || [];
            
            // Carrega os posts primeiro, depois os produtos
            carregarArquivos(todosOsPosts, () => {
                carregarArquivos(todosOsProdutos, () => {
                    // Quando AMBOS terminarem, avisa o sistema!
                    console.log("[Loader] Todos os dados foram injetados com sucesso.");
                    document.dispatchEvent(new CustomEvent('dadosProntos'));
                });
            });
        }
    };
    
    document.head.appendChild(manifestScript);
})();

