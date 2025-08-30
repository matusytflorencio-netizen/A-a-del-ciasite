
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        const cartCount = document.querySelector('.cart-count');
        const listaItens = document.getElementById('lista-itens');
        const carrinhoVazio = document.getElementById('carrinho-vazio');
        const carrinhoCheio = document.getElementById('carrinho-cheio');
        const subtotalElement = document.getElementById('subtotal');
        const totalElement = document.getElementById('total-pedido');
        const finalizarBtn = document.getElementById('finalizar-pedido');
        const modal = document.getElementById('modal-confirmacao');
        const fecharModal = document.querySelector('.fechar-modal');
        
        function atualizarContador() {
            const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
            cartCount.textContent = totalItens;
        }
        
        function renderizarCarrinho() {
            if (carrinho.length === 0) {
                carrinhoVazio.style.display = 'block';
                carrinhoCheio.style.display = 'none';
                return;
            }
            
            carrinhoVazio.style.display = 'none';
            carrinhoCheio.style.display = 'block';
            
            listaItens.innerHTML = '';
            let subtotal = 0;
            
            carrinho.forEach((item, index) => {
                const itemTotal = item.preco * item.quantidade;
                subtotal += itemTotal;
                
                const itemElement = document.createElement('div');
                itemElement.classList.add('carrinho-item');
                itemElement.innerHTML = `
                    <div class="carrinho-item-info">
                        <div class="carrinho-item-nome">${item.nome} - ${item.tamanho}</div>
                        <div class="carrinho-item-detalhes">
                            ${item.acompanhamentos.length > 0 ? 'Acompanhamentos: ' + item.acompanhamentos.join(', ') : ''}
                            ${item.cobertura ? ' | Cobertura: ' + item.cobertura : ''}
                        </div>
                        <div class="carrinho-item-preco">R$ ${itemTotal.toFixed(2)}</div>
                    </div>
                    <div class="carrinho-item-acao">
                        <div class="carrinho-item-quantidade">
                            <button class="quantidade-btn diminuir" data-index="${index}">-</button>
                            <span class="quantidade-valor">${item.quantidade}</span>
                            <button class="quantidade-btn aumentar" data-index="${index}">+</button>
                        </div>
                        <button class="remover-item" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `;
                
                listaItens.appendChild(itemElement);
            });
            
            
            const taxaEntrega = 5.00;
            const total = subtotal + taxaEntrega;
            
            subtotalElement.textContent = subtotal.toFixed(2);
            totalElement.textContent = total.toFixed(2);
                                  document.querySelectorAll('.diminuir').forEach(btn => {
                btn.addEventListener('click', () => {
                    const index = parseInt(btn.getAttribute('data-index'));
                    if (carrinho[index].quantidade > 1) {
                        carrinho[index].quantidade--;
                    } else {
                        carrinho.splice(index, 1);
                    }
                    salvarEAtualizarCarrinho();
                });
            });
            
            document.querySelectorAll('.aumentar').forEach(btn => {
                btn.addEventListener('click', () => {
                    const index = parseInt(btn.getAttribute('data-index'));
                    carrinho[index].quantidade++;
                    salvarEAtualizarCarrinho();
                });
            });
            
            document.querySelectorAll('.remover-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    const index = parseInt(btn.getAttribute('data-index'));
                    carrinho.splice(index, 1);
                    salvarEAtualizarCarrinho();
                });
            });
        }

        
        function salvarEAtualizarCarrinho() {
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
            atualizarContador();
            renderizarCarrinho();
        }

        finalizarBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
            
            carrinho = [];
            salvarEAtualizarCarrinho();
        });

        fecharModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
                      
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });


        atualizarContador();
        renderizarCarrinho();
    