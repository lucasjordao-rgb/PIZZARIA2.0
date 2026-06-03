// Base de dados (cardápio com imagens)
const menuData = {
    entradas: [
        { id: 1, nome: "Bruschetta de Tomate e Manjericão", descricao: "Pães artesanais grelhados, tomates frescos, alho, manjericão e azeite extra virgem.", preco: 24.90, imagem: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&h=400&fit=crop" },
        { id: 2, nome: "Iscas de Frango Crocantes", descricao: "Tiras empanadas crocantes servidas com molho barbecue e maionese temperada.", preco: 32.50, imagem: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&h=400&fit=crop" },
        { id: 3, nome: "Camarão al Limone", descricao: "Camarões salteados com manteiga, limão siciliano e salsinha.", preco: 39.90, imagem: "https://images.unsplash.com/photo-1625938144755-652e08e359b2?w=500&h=400&fit=crop" }
    ],
    pizzasG: [
        { id: 4, nome: "Margherita Especial", descricao: "Molho de tomate, mussarela de búfala, manjericão fresco e parmesão.", preco: 69.90, imagem: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&h=400&fit=crop" },
        { id: 5, nome: "Pepperoni Intenso", descricao: "Muita mussarela, pepperoni defumado, orégano e finalização com azeite.", preco: 79.90, imagem: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=400&fit=crop" },
        { id: 6, nome: "Quatro Queijos LJ", descricao: "Mussarela, provolone, gorgonzola e parmesão com um toque de melado.", preco: 74.90, imagem: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop" },
        { id: 7, nome: "Portuguesa Premium", descricao: "Presunto, ovos, cebola, azeitonas, ervilha e mussarela.", preco: 76.90, imagem: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&h=400&fit=crop" }
    ],
    pizzasM: [
        { id: 8, nome: "Calabresa da Casa", descricao: "Calabresa em lâminas, cebola roxa, mussarela e azeitonas verdes.", preco: 54.90, imagem: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=400&fit=crop" },
        { id: 9, nome: "Frango com Catupiry", descricao: "Frango desfiado, catupiry original, milho e orégano.", preco: 58.90, imagem: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop" },
        { id: 10, nome: "Vegetariana Deluxe", descricao: "Abobrinha, berinjela, pimentão, champignon, mussarela e tomate seco.", preco: 56.90, imagem: "https://images.unsplash.com/photo-1571066811602-716837aa0b6c?w=500&h=400&fit=crop" }
    ],
    pizzasP: [
        { id: 11, nome: "Mussarela Simples", descricao: "Molho tradicional, mussarela e orégano. Tamanho individual (4 fatias).", preco: 34.90, imagem: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=500&h=400&fit=crop" },
        { id: 12, nome: "Napolitana", descricao: "Mussarela, rodelas de tomate, parmesão, alho e manjericão.", preco: 36.90, imagem: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=400&fit=crop" },
        { id: 13, nome: "Rústica de Rucula", descricao: "Mussarela, rúcula, tomate cereja e lascas de parmesão.", preco: 38.90, imagem: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500&h=400&fit=crop" }
    ],
    pizzasDoces: [
        { id: 14, nome: "Romeu & Julieta", descricao: "Goiabada cascão e queijo mussarela derretido, finalizada com canela.", preco: 49.90, imagem: "https://images.unsplash.com/photo-1571066811602-716837aa0b6c?w=500&h=400&fit=crop" },
        { id: 15, nome: "Banana Caramelada", descricao: "Banana flambada, leite condensado, canela e granulados.", preco: 52.90, imagem: "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?w=500&h=400&fit=crop" },
        { id: 16, nome: "Chocolate com Morango", descricao: "Chocolate ao leite, morangos frescos e raspas de chocolate branco.", preco: 55.90, imagem: "https://images.unsplash.com/photo-1593246049226-ded77bf90326?w=500&h=400&fit=crop" }
    ],
    bebidas: [
        { id: 17, nome: "Coca-Cola (Lata)", descricao: "Lata 350ml bem gelada.", preco: 7.90, imagem: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=500&h=400&fit=crop" },
        { id: 18, nome: "Suco Natural de Laranja", descricao: "Laranja da polpa, 500ml.", preco: 12.90, imagem: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&h=400&fit=crop" },
        { id: 19, nome: "Água Mineral", descricao: "Com ou sem gás 500ml.", preco: 5.00, imagem: "https://images.unsplash.com/photo-1616118132534-3815505da4e1?w=500&h=400&fit=crop" },
        { id: 20, nome: "Chopp Artesanal (400ml)", descricao: "Chopp claro ou escuro - tradição italiana.", preco: 14.90, imagem: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=500&h=400&fit=crop" }
    ],
    sobremesas: [
        { id: 21, nome: "Tiramisu Clássico", descricao: "Camadas de biscoito champagne, café, creme de mascarpone e cacau.", preco: 18.90, imagem: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop" },
        { id: 22, nome: "Pudim de Leite Condensado", descricao: "Pudim cremoso com calda de caramelo.", preco: 12.90, imagem: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&h=400&fit=crop" },
        { id: 23, nome: "Brownie com Sorvete", descricao: "Brownie de chocolate belga + bola de creme.", preco: 19.90, imagem: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=400&fit=crop" }
    ]
};

let cart = [];
let selectedRating = 0;

// Função para encontrar produto por ID
function findProductById(id) {
    for (const category in menuData) {
        const product = menuData[category].find(p => p.id === id);
        if (product) return product;
    }
    return null;
}

// Renderizar todos os produtos
function renderAllCategories() {
    renderCategory('entradas', 'entradasGrid');
    renderCategory('pizzasG', 'pizzasGGrid');
    renderCategory('pizzasM', 'pizzasMGrid');
    renderCategory('pizzasP', 'pizzasPGrid');
    renderCategory('pizzasDoces', 'pizzasDocesGrid');
    renderCategory('bebidas', 'bebidasGrid');
    renderCategory('sobremesas', 'sobremesasGrid');
}

function renderCategory(categoryId, elementId) {
    const container = document.getElementById(elementId);
    if (!container) return;
    const items = menuData[categoryId];
    if (!items) return;
    
    let html = '';
    items.forEach(item => {
        html += `
            <div class="card-item">
                <img class="product-image" src="${item.imagem}" alt="${item.nome}" loading="lazy" onerror="this.src='https://via.placeholder.com/500x400/D32F2F/white?text=Pizzas+LJ'">
                <div class="card-content">
                    <div class="item-name">
                        <h3>${item.nome}</h3>
                        <span class="price">R$ ${item.preco.toFixed(2)}</span>
                    </div>
                    <div class="description">${item.descricao}</div>
                    <button class="add-to-cart-btn" data-id="${item.id}">➕ Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
    
    // Adicionar eventos aos botões
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

// Funções do Carrinho
function addToCart(productId) {
    const product = findProductById(productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showNotification(`${product.nome} adicionado ao carrinho!`);
}

function updateCartUI() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    const cartCountSpan = document.getElementById('cartCount');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart-msg">Seu carrinho está vazio</p>';
        cartTotalSpan.textContent = 'R$ 0,00';
        cartCountSpan.textContent = '0';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.preco * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.nome}</h4>
                    <small>R$ ${item.preco.toFixed(2)} cada</small>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `;
    });
    
    cartItemsDiv.innerHTML = html;
    cartTotalSpan.textContent = `R$ ${total.toFixed(2)}`;
    cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function changeQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function showNotification(msg) {
    const notification = document.createElement('div');
    notification.textContent = msg;
    notification.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: #4caf50;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 2000;
        animation: fadeInOut 2s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

// Finalizar pedido
function checkout() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio! Adicione alguns itens primeiro.');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.preco * item.quantity), 0);
    const now = new Date();
    const orderNumber = Math.floor(Math.random() * 10000);
    
    let invoiceHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <h3>Pizzas LJ</h3>
            <p>Rua das Margueritas, 315 - Centro, SP</p>
            <p>Tel: (11) 3456-7890</p>
        </div>
        <hr>
        <p><strong>Pedido #${orderNumber}</strong></p>
        <p><strong>Data:</strong> ${now.toLocaleString()}</p>
        <hr>
        <table style="width: 100%; margin: 15px 0;">
            <thead>
                <tr><th>Item</th><th>Qtd</th><th>Unit</th><th>Subtotal</th></tr>
            </thead>
            <tbody>
    `;
    
    cart.forEach(item => {
        invoiceHTML += `
            <tr>
                <td>${item.nome}</td>
                <td style="text-align: center;">${item.quantity}</td>
                <td style="text-align: right;">R$ ${item.preco.toFixed(2)}</td>
                <td style="text-align: right;">R$ ${(item.preco * item.quantity).toFixed(2)}</td>
            </tr>
        `;
    });
    
    invoiceHTML += `
            </tbody>
        </table>
        <hr>
        <div style="display: flex; justify-content: space-between; font-weight: bold; margin-top: 15px;">
            <span>TOTAL</span>
            <span>R$ ${total.toFixed(2)}</span>
        </div>
        <hr>
        <div style="text-align: center; margin-top: 20px; font-size: 12px;">
            <p>Obrigado pela preferência!</p>
            <p>Volte sempre à Pizzas LJ 🍕</p>
        </div>
    `;
    
    document.getElementById('invoiceContent').innerHTML = invoiceHTML;
    document.getElementById('invoiceModal').style.display = 'block';
    
    // Limpar carrinho após finalizar
    cart = [];
    updateCartUI();
}

// Navegação por categorias
function initTabs() {
    const buttons = document.querySelectorAll('.cat-btn');
    const sections = document.querySelectorAll('.menu-section');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-cat');
            
            // Atualizar botões
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Mostrar seção correta
            sections.forEach(section => {
                if (section.id === category) {
                    section.classList.add('active-section');
                } else {
                    section.classList.remove('active-section');
                }
            });
        });
    });
}

// Sistema de avaliação
function initRatingSystem() {
    const stars = document.querySelectorAll('.star');
    const submitBtn = document.getElementById('submitRating');
    const ratingModal = document.getElementById('ratingModal');
    const closeModal = document.getElementById('closeRatingModal');
    
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            selectedRating = rating;
            
            stars.forEach(s => {
                const starRating = parseInt(s.dataset.rating);
                if (starRating <= rating) {
                    s.classList.add('selected');
                } else {
                    s.classList.remove('selected');
                }
            });
        });
    });
    
    submitBtn.addEventListener('click', () => {
        if (selectedRating === 0) {
            alert('Por favor, selecione uma classificação em estrelas!');
            return;
        }
        
        const comment = document.getElementById('ratingComment').value;
        alert(`⭐ Obrigado pela avaliação!\nSua nota: ${selectedRating} estrelas\nComentário: ${comment || "Sem comentário"}\n\nSua opinião é muito importante para nós!`);
        
        ratingModal.style.display = 'none';
        selectedRating = 0;
        document.getElementById('ratingComment').value = '';
        stars.forEach(s => s.classList.remove('selected'));
    });
    
    closeModal.onclick = () => {
        ratingModal.style.display = 'none';
    };
}

// Mostrar modal de avaliação após o pedido
function showRatingModal() {
    const ratingModal = document.getElementById('ratingModal');
    ratingModal.style.display = 'block';
}

// Configurar eventos de carrinho
function setupCartEvents() {
    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCart');
    const cartSidebar = document.getElementById('cartSidebar');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    openCartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('open');
    });
    
    closeCartBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });
    
    checkoutBtn.addEventListener('click', () => {
        checkout();
        cartSidebar.classList.remove('open');
        setTimeout(() => {
            showRatingModal();
        }, 500);
    });
    
    // Fechar carrinho clicando fora
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !openCartBtn.contains(e.target) && cartSidebar.classList.contains('open')) {
            cartSidebar.classList.remove('open');
        }
    });
}

// Configurar modais de nota fiscal
function setupInvoiceModal() {
    const invoiceModal = document.getElementById('invoiceModal');
    const closeInvoice = document.getElementById('closeInvoiceModal');
    const closeInvoiceBtn = document.getElementById('closeInvoiceBtn');
    
    closeInvoice.onclick = () => {
        invoiceModal.style.display = 'none';
    };
    
    closeInvoiceBtn.onclick = () => {
        invoiceModal.style.display = 'none';
    };
    
    window.onclick = (event) => {
        if (event.target === invoiceModal) {
            invoiceModal.style.display = 'none';
        }
        if (event.target === document.getElementById('ratingModal')) {
            document.getElementById('ratingModal').style.display = 'none';
        }
    };
}

// Modo escuro
function setupDarkMode() {
    const darkModeBtn = document.getElementById('darkModeToggle');
    darkModeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            darkModeBtn.textContent = '☀️ Modo Claro';
        } else {
            darkModeBtn.textContent = '🌙 Modo Escuro';
        }
    });
}

// Tornar funções globais para uso no HTML
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderAllCategories();
    initTabs();
    setupCartEvents();
    setupInvoiceModal();
    setupDarkMode();
    initRatingSystem();
    
    // Estilo para animação de notificação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(20px); }
            15% { opacity: 1; transform: translateY(0); }
            85% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-20px); }
        }
    `;
    document.head.appendChild(style);
});