/**
 * A[l]titude - Modal Engine & Media Carousel
 */

(function () {
    let currentMediaIndex = 0;
    let mediaList = [];

    const ModalEngine = {
        abrir(id) {
            const produtosData = window.produtos?.lista || [];
            const produto = produtosData.find(p => p.id === id);

            if (!produto) {
                console.error(`[ModalEngine] Produto ID ${id} não localizado.`);
                return;
            }

            mediaList = produto.media && produto.media.length > 0
                ? produto.media
                : [{ type: 'image', url: produto.imagem || 'images/favicon.png' }];

            currentMediaIndex = 0;

            this.preencher(produto);
            this.toggleVisibilidade(true);
            this.renderizarCarrossel();
        },

        preencher(produto) {
            document.getElementById('modalProdutoNome').innerText = produto.nome;
            
            const estrelas = '★'.repeat(Math.floor(produto.avaliacao)) + (produto.avaliacao % 1 >= 0.5 ? '½' : '');
            document.getElementById('modalProdutoRating').innerHTML = `${estrelas} (${produto.avaliacao})`;
            document.getElementById('modalProdutoDescricao').innerText = produto.descricaoCurta;

            // LÓGICA UNIVERSAL DE ESPECIFICAÇÕES TÉCNICAS
            const specsContainer = document.getElementById('modalProdutoEspecificacoes');
            if (specsContainer) {
                if (produto.especificacoes && Object.keys(produto.especificacoes).length > 0) {
                    
                    // Mapeia dinamicamente qualquer chave e valor que você colocar no produto
                    const htmlSpecs = Object.entries(produto.especificacoes).map(([chave, valor]) => {
                        // Formata o nome da chave: de "tipoPisada" para "Tipo Pisada" ou "tipo_pisada" para "Tipo pisada"
                        // Além disso, adiciona espaços antes de letras maiúsculas para ficar estético
                        const chaveFormatada = chave
                            .replace(/([A-Z])/g, ' $1') // Adiciona espaço antes de maiúsculas (CamelCase)
                            .replace(/^./, str => str.toUpperCase()); // Deixa a primeira letra maiúscula

                        // Se o valor for um array (como a lista de tecnologias), junta com vírgula
                        const valorFormatado = Array.isArray(valor) ? valor.join(', ') : valor;

                        return `<li><strong>${chaveFormatada}:</strong> ${valorFormatado}</li>`;
                    }).join('');

                    specsContainer.innerHTML = `
                        <div class="specs-box">
                            <h3>Especificações Técnicas</h3>
                            <ul>
                                ${htmlSpecs}
                            </ul>
                        </div>
                    `;
                } else {
                    specsContainer.innerHTML = ''; // Se o produto não tiver especificações, o bloco fica totalmente oculto
                }
            }

            document.getElementById('modalProdutoDetalhes').innerHTML = `
                <strong>Características Selecionadas:</strong><br>
                • Curadoria Premium A[l]titude<br>
                • Item altamente avaliado por compradores<br>
                • Disponibilidade imediata através do parceiro oficial<br>
            `;

            const ofertaLink = document.getElementById('modalOfertaLink');
            if (produto.linkAfiliado) {
                ofertaLink.href = produto.linkAfiliado;
                ofertaLink.setAttribute('rel', 'noopener noreferrer nofollow sponsored');
                ofertaLink.style.opacity = '1';
                ofertaLink.style.pointerEvents = 'auto';
            } else {
                ofertaLink.href = '#';
                ofertaLink.style.opacity = '0.4';
                ofertaLink.style.pointerEvents = 'none';
            }
        },

        getYouTubeEmbedUrl(url) {
            const regExp = /^.*(youtu/.be//|v//|u///w//|embed//|watch/?v=|&v=)([^#&?]*).*/;
            const match = url.match(regExp);
            const videoId = (match && match[2].length === 11) ? match[2] : null;
            return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1` : url;
        },

        renderizarCarrossel() {
            const slideContainer = document.getElementById('carouselSlide');
            const dotsContainer  = document.getElementById('carouselDots');
            if (!slideContainer) return;

            const media = mediaList[currentMediaIndex];

            if (media.type === 'video') {
                if (media.url.includes('youtube.com') || media.url.includes('youtu.be')) {
                    const embedUrl = this.getYouTubeEmbedUrl(media.url);
                    slideContainer.innerHTML = `
                        <iframe class="carousel-video" src="${embedUrl}"
                                frameborder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowfullscreen
                                style="width:100%; height:100%; min-height:400px;">
                        </iframe>`;
                } else {
                    slideContainer.innerHTML = `<video controls class="carousel-video" src="${media.url}" autoplay muted loop></video>`;
                }
            } else {
                slideContainer.innerHTML = `<img src="${media.url}" alt="Visualização do produto" class="carousel-img">`;
            }

            if (dotsContainer) {
                dotsContainer.innerHTML = '';
                mediaList.forEach((_, idx) => {
                    const dot = document.createElement('span');
                    dot.className = `dot ${idx === currentMediaIndex ? 'active' : ''}`;
                    dot.addEventListener('click', () => {
                        currentMediaIndex = idx;
                        this.renderizarCarrossel();
                    });
                    dotsContainer.appendChild(dot);
                });
            }
        },

        toggleVisibilidade(abrir) {
            const modal = document.getElementById('productModal');
            if (!modal) return;
            modal.style.display = abrir ? 'flex' : 'none';
            document.body.style.overflow = abrir ? 'hidden' : '';
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        const modal = document.getElementById('productModal');
        if (!modal) return;

        modal.querySelector('.close-modal')?.addEventListener('click', () => ModalEngine.toggleVisibilidade(false));
        modal.addEventListener('click', (e) => { if (e.target === modal) ModalEngine.toggleVisibilidade(false); });
        window.addEventListener('keydown', (e) => { if (e.key === 'Escape') ModalEngine.toggleVisibilidade(false); });

        modal.querySelector('.carousel-prev')?.addEventListener('click', () => {
            currentMediaIndex = (currentMediaIndex - 1 + mediaList.length) % mediaList.length;
            ModalEngine.renderizarCarrossel();
        });

        modal.querySelector('.carousel-next')?.addEventListener('click', () => {
            currentMediaIndex = (currentMediaIndex + 1) % mediaList.length;
            ModalEngine.renderizarCarrossel();
        });

        // Delegação de eventos para abrir modal via botão "Ver Detalhes"
        document.body.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn-detalhes');
            if (btn) {
                const id = parseInt(btn.getAttribute('data-id'), 10);
                ModalEngine.abrir(id);
            }
        });
    });

    window.ModalModule = ModalEngine;
})();

