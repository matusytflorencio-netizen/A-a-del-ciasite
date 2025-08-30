    document.querySelector('.menu-toggle').addEventListener('click', function() {
            document.querySelector('.nav-links').classList.toggle('active');
        });
           document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    
                    document.querySelector('.nav-links').classList.remove('active');
                }
            });
        });

        
        function animateOnScroll() {
            const elements = document.querySelectorAll('.cardapio-item, .beneficio, .galeria-item');
            
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                
                if(elementPosition < screenPosition) {
                    element.style.opacity = 1;
                    element.style.transform = 'translateY(0)';
                }
            });
        }

        document.querySelectorAll('.cardapio-item, .beneficio, .galeria-item').forEach(element => {
            element.style.opacity = 0;
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'all 0.5s ease';
        });

        
        window.addEventListener('load', animateOnScroll);
        window.addEventListener('scroll', animateOnScroll);

        
        const categoriaBtns = document.querySelectorAll('.categoria-btn');
        const cardapioItems = document.querySelectorAll('.cardapio-item');

        categoriaBtns.forEach(btn => {
            btn.addEventListener('click', function() {
        
                categoriaBtns.forEach(b => b.classList.remove('active'));
                
                this.classList.add('active');
               
                const categoria = this.getAttribute('data-categoria');
                
                cardapioItems.forEach(item => {
                    if(categoria === 'acai' || item.getAttribute('data-categoria') === categoria) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });

        const tamanhos = document.querySelectorAll('.tamanho');
        const acompanhamentos = document.querySelectorAll('.acompanhamento');
        let pedidoAtual = {
            produto: 'Açaí Tradicional', 
            tamanho: null,
            acompanhamentos: [],
            cobertura: null,
            precoTotal: 0
        };
       
        tamanhos.forEach(tamanho => {
            tamanho.addEventListener('click', () => {
       
                tamanhos.forEach(t => t.classList.remove('selecionado'));
                                              tamanho.classList.add('selecionado');
                const precoTexto = tamanho.querySelector('.preco').textContent;
                const medida = tamanho.querySelector('.medida').textContent;
                const preco = parseFloat(precoTexto.replace('R$ ', '').replace(',', '.'));
                
                pedidoAtual.tamanho = {
                    medida: medida,
                    preco: preco
                };
                
                pedidoAtual.precoTotal = preco;
            });
        });

        acompanhamentos.forEach(acomp => {
            acomp.addEventListener('click', () => {
                const nome = acomp.textContent;
                const categoria = acomp.closest('.acompanhamentos').querySelector('h4').textContent;
                
                if (categoria.includes('Cobertura')) {
                     document.querySelectorAll('.acompanhamento').forEach(a => {
                        if (a.closest('.acompanhamentos').querySelector('h4').textContent.includes('Cobertura')) {
                            a.classList.remove('selecionado');
                        }
                    });
                    acomp.classList.add('selecionado');
                    pedidoAtual.cobertura = nome;
                } else {
                    
                    if (acomp.classList.contains('selecionado')) {
                        acomp.classList.remove('selecionado');
                        pedidoAtual.acompanhamentos = pedidoAtual.acompanhamentos.filter(item => item !== nome);
                    } else {
                        if (pedidoAtual.acompanhamentos.length < 3) {
                            acomp.classList.add('selecionado');
                            pedidoAtual.acompanhamentos.push(nome);
                        } else {
                            alert('Você pode selecionar no máximo 3 acompanhamentos!');
                        }
                    }
                }
            });
        });
      document.querySelectorAll('.adicionar-carrinho').forEach(button => {
            button.addEventListener('click', function(e) {
                
                if (!pedidoAtual.tamanho) {
                    alert('Por favor, selecione um tamanho!');
                    return;
                }
                
                const categoriaAtiva = document.querySelector('.categoria-btn.active').getAttribute('data-categoria');
                let nomeProduto = '';
                
                switch(categoriaAtiva) {
                    case 'acai':
                        nomeProduto = 'Açaí Tradicional';
                        break;
                    case 'guarana':
                        nomeProduto = 'Guaraná Natural';
                        break;
                    case 'guaracai':
                        nomeProduto = 'Guaraçaí Especial';
                        break;
                }
               
                const itemCarrinho = {
                    nome: nomeProduto,
                    tamanho: pedidoAtual.tamanho.medida,
                    preco: pedidoAtual.tamanho.preco,
                    acompanhamentos: [...pedidoAtual.acompanhamentos],
                    cobertura: pedidoAtual.cobertura,
                    quantidade: 1
                };
                
                let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
                carrinho.push(itemCarrinho);
                localStorage.setItem('carrinho', JSON.stringify(carrinho));
                              
                this.textContent = 'Adicionado!';
                this.style.background = 'green';
                
                setTimeout(() => {
                   
                    window.location.href = 'indexsegundo.html';
                }, 1000);
            });
        });
        
        
(function() {
    const chatWindow = document.getElementById("chatWindow");
    const chatBody = document.getElementById("chatBody");

    window.toggleChat = function() {
        chatWindow.style.display = chatWindow.style.display === "flex" ? "none" : "flex";
    }

    window.sendQuestion = function(question, answer) {
        const userMsg = document.createElement("div");
        userMsg.className = "message user-message";
        userMsg.innerText = question;
        chatBody.appendChild(userMsg);

        const botMsg = document.createElement("div");
        botMsg.className = "message bot-message";
        botMsg.innerText = answer;
        chatBody.appendChild(botMsg);

        chatBody.scrollTop = chatBody.scrollHeight;
    }
})();
    
    