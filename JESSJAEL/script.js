// Variables globales
let currentUser = null;
let cart = [];
let currentDamasFilter = 'todas';
let currentCaballerosFilter = 'todos';

// Productos de la tienda con categorías
const products = {
    damas: [
        // Blusas
        {
            id: 'd1',
            name: 'Blusa Casual Blanca',
            description: 'Blusa de algodón suave con diseño moderno. Ideal para el día a día.',
            price: 35.99,
            image: 'imagenes/damas/blusa-blanca.jpg',
            category: 'blusas',
            sizes: ['S', 'M', 'L', 'XL']
        },
        {
            id: 'd2',
            name: 'Blusa Elegante Negra',
            description: 'Blusa de seda con cuello V. Perfecta para eventos formales.',
            price: 45.99,
            image: 'imagenes/damas/blusa-negra.jpg',
            category: 'blusas',
            sizes: ['XS', 'S', 'M', 'L', 'XL']
        },
        {
            id: 'd3',
            name: 'Blusa Floral Primavera',
            description: 'Blusa con estampado floral, fresca y colorida.',
            price: 38.99,
            image: 'imagenes/damas/blusa-floral.jpg',
            category: 'blusas',
            sizes: ['S', 'M', 'L', 'XL']
        },
        // Faldas
        {
            id: 'd4',
            name: 'Falda Plisada Midi',
            description: 'Falda midi plisada con caída perfecta. Elegancia garantizada.',
            price: 44.99,
            image: 'imagenes/damas/falda-plisada.jpg',
            category: 'faldas',
            sizes: ['XS', 'S', 'M', 'L']
        },
        {
            id: 'd5',
            name: 'Falda Lápiz Negra',
            description: 'Falda de corte lápiz para look profesional.',
            price: 42.99,
            image: 'imagenes/damas/falda-negra.jpg',
            category: 'faldas',
            sizes: ['S', 'M', 'L', 'XL']
        },
        {
            id: 'd6',
            name: 'Falda Vaquera Casual',
            description: 'Falda de mezclilla con botones frontales, estilo casual.',
            price: 46.99,
            image: 'imagenes/damas/falda-vaquera.jpg',
            category: 'faldas',
            sizes: ['S', 'M', 'L', 'XL']
        },
        // Vestidos
        {
            id: 'd7',
            name: 'Vestido Base',
            description: 'Vestido base color café.',
            price: 7.00,
            image: 'vestidos/vestidobas7.jpeg',
            category: 'vestidos',
            sizes: ['M']
        },
        {
            id: 'd8',
            name: 'Vestido Floreado',
            description: 'Vestido color verde y floreado.',
            price: 8.00,
            image: 'vestidos/vestido8.jpeg',
            category: 'vestidos',
            sizes: ['M']
        },
        {
            id: 'd9',
            name: 'Vestido Floreado',
            description: 'Vestido floreado color rojo y negro.',
            price: 10.00,
            image: 'vestidos/vestido10.jpeg',
            category: 'vestidos',
            sizes: ['M']
        },
          {
            id: 'd10',
            name: 'Vestido Floreado',
            description: 'Vestido floreado color rojo y negro.',
            price: 10.00,
            image: 'vestidos/vestidoL10 .jpeg',
            category: 'vestidos',
            sizes: ['L']
        },
          {
            id: 'd11',
            name: 'Vestido Tigresa',
            description: 'Vestido floreado color rojo y negro.',
            price: 10.00,
            image: 'vestidos/vestidoM10.jpeg',
            category: 'vestidos',
            sizes: ['M']
        },
          {
            id: 'd12',
            name: 'Vestido Plomo',
            description: 'Vestido floreado color rojo y negro.',
            price: 10.00,
            image: 'vestidos/vestidoplomo10.png',
            category: 'vestidos',
            sizes: ['M']
        },
          {
            id: 'd13',
            name: 'Vestido Playero',
            description: 'Vestido playero de blanco y negro.',
            price: 7.00,
            image: 'vestidos/vestidosSM7.jpeg',
            category: 'vestidos',
            sizes: ['SM']
        },
        // Carteras
        {
            id: 'd10',
            name: 'Cartera Elegante Cuero',
            description: 'Cartera de cuero sintético de alta calidad.',
            price: 65.99,
            image: 'imagenes/damas/cartera-cuero.jpg',
            category: 'carteras',
            sizes: ['Única']
        },
        {
            id: 'd11',
            name: 'Bolso Tote Grande',
            description: 'Bolso espacioso perfecto para el día a día.',
            price: 55.99,
            image: 'imagenes/damas/bolso-tote.jpg',
            category: 'carteras',
            sizes: ['Única']
        },
        {
            id: 'd12',
            name: 'Clutch Fiesta Dorado',
            description: 'Clutch elegante con detalles dorados para eventos especiales.',
            price: 45.99,
            image: 'imagenes/damas/clutch-dorado.jpg',
            category: 'carteras',
            sizes: ['Única']
        },
        // Bodys
        {
            id: 'd13',
            name: 'Body Encaje',
            description: 'Body de encaje, elegante y cómodo.',
            price: 29.99,
            image: 'imagenes/damas/body-encaje.jpg',
            category: 'bodys',
            sizes: ['XS', 'S', 'M', 'L']
        },
        {
            id: 'd14',
            name: 'Body Básico Negro',
            description: 'Body básico de algodón, ideal para cualquier ocasión.',
            price: 24.99,
            image: 'imagenes/damas/body-negro.jpg',
            category: 'bodys',
            sizes: ['XS', 'S', 'M', 'L', 'XL']
        },
        {
            id: 'd15',
            name: 'Body Manga Larga',
            description: 'Body de manga larga con cuello alto.',
            price: 32.99,
            image: 'imagenes/damas/body-manga-larga.jpg',
            category: 'bodys',
            sizes: ['S', 'M', 'L', 'XL']
        },
        // Cinturones
        {
            id: 'd16',
            name: 'Cinturón Clásico Cuero',
            description: 'Cinturón de cuero con hebilla metálica.',
            price: 19.99,
            image: 'imagenes/damas/cinturon-cuero.jpg',
            category: 'cinturones',
            sizes: ['S', 'M', 'L']
        },
        {
            id: 'd17',
            name: 'Cinturón Ancho Negro',
            description: 'Cinturón ancho elástico, perfecto para vestidos.',
            price: 22.99,
            image: 'imagenes/damas/cinturon-ancho.jpg',
            category: 'cinturones',
            sizes: ['S', 'M', 'L', 'XL']
        },
        {
            id: 'd18',
            name: 'Cinturón Trenzado Café',
            description: 'Cinturón trenzado estilo casual.',
            price: 18.99,
            image: 'imagenes/damas/cinturon-trenzado.jpg',
            category: 'cinturones',
            sizes: ['S', 'M', 'L']
        }
    ],
    caballeros: [
        // Camisetas
        {
            id: 'c1',
            name: 'Camiseta Polo Café',
            description: 'Camiseta de algodón 100%, corte clásico.',
            price: 7.00,
            image: 'camisetas/camisetaM.png',
            category: 'camisetas',
            sizes: ['M']
        },
        {
            id: 'c2',
            name: 'Camiseta Azul',
            description: 'Camiseta de algodón 100%, corte clásico.',
            price: 7.00,
            image: 'camisetas/camisetaS.png',
            category: 'camisetas',
            sizes: ['S']
        },
        {
            id: 'c3',
         name: 'Camiseta Verde',
            description: 'Camiseta de algodón 100%, corte clásico.',
            price: 7.00,
            image: 'camisetas/camisetaXL.png',
            category: 'camisetas',
            sizes: ['M']
        },
        // Camisas
        {
            id: 'c4',
            name: 'Camisa Verde',
            description: 'Camisa de algodón 100%, corte clásico.',
            price: 7.00,
            image: 'camisetas/camisetaXL.png',
            category: 'camisas',
            sizes: ['XL']
        },
        {
            id: 'c5',
            name: 'Camisa Casual Cuadros',
            description: 'Camisa de manga larga con patrón de cuadros.',
            price: 42.99,
            image: 'imagenes/caballeros/camisa-cuadros.jpg',
            category: 'camisas',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        {
            id: 'c6',
            name: 'Camisa Lino Azul',
            description: 'Camisa de lino ligera, perfecta para clima cálido.',
            price: 48.99,
            image: 'imagenes/caballeros/camisa-lino.jpg',
            category: 'camisas',
            sizes: ['S', 'M', 'L', 'XL']
        },
        // Pantalones (agregados)
        {
            id: 'c7',
            name: 'Jeans Clásicos',
            description: 'Jeans de mezclilla premium con corte recto. Comodidad y estilo.',
            price: 65.99,
            image: 'imagenes/caballeros/jeans-clasicos.jpg',
            category: 'pantalones',
            sizes: ['30', '32', '34', '36', '38']
        },
        {
            id: 'c8',
            name: 'Pantalón Chino Beige',
            description: 'Pantalón chino casual elegante.',
            price: 59.99,
            image: 'imagenes/caballeros/pantalon-chino.jpg',
            category: 'pantalones',
            sizes: ['30', '32', '34', '36', '38']
        },
        {
            id: 'c9',
            name: 'Pantalón Vestir Negro',
            description: 'Pantalón de vestir formal con corte perfecto.',
            price: 69.99,
            image: 'imagenes/caballeros/pantalon-vestir.jpg',
            category: 'pantalones',
            sizes: ['30', '32', '34', '36', '38']
        },
        // Pantalonetas
        {
            id: 'c10',
            name: 'Pantaloneta Deportiva Pro',
            description: 'Pantaloneta deportiva con tecnología quick-dry.',
            price: 35.99,
            image: 'imagenes/caballeros/pantaloneta-deportiva.jpg',
            category: 'pantalonetas',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        {
            id: 'c11',
            name: 'Pantaloneta Playa',
            description: 'Pantaloneta ligera para playa y piscina.',
            price: 32.99,
            image: 'imagenes/caballeros/pantaloneta-playa.jpg',
            category: 'pantalonetas',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        {
            id: 'c12',
            name: 'Pantaloneta Casual',
            description: 'Pantaloneta casual para uso diario.',
            price: 29.99,
            image: 'imagenes/caballeros/pantaloneta-casual.jpg',
            category: 'pantalonetas',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        // Busos
        {
            id: 'c13',
            name: 'Buso Hoodie',
            description: 'Buso con capucha, ideal para clima fresco.',
            price: 49.99,
            image: 'imagenes/caballeros/buso-hoodie.jpg',
            category: 'busos',
            sizes: ['S', 'M', 'L', 'XL']
        },
        {
            id: 'c14',
            name: 'Buso Deportivo',
            description: 'Buso deportivo con cierre completo.',
            price: 52.99,
            image: 'imagenes/caballeros/buso-deportivo.jpg',
            category: 'busos',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        {
            id: 'c15',
            name: 'Buso Básico Gris',
            description: 'Buso básico sin capucha, cómodo y versátil.',
            price: 44.99,
            image: 'imagenes/caballeros/buso-gris.jpg',
            category: 'busos',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        // Pantalones Deportivos
        {
            id: 'c16',
            name: 'Pantalón Deportivo Jogger',
            description: 'Jogger deportivo, cómodo y moderno.',
            price: 39.99,
            image: 'imagenes/caballeros/pantalon-jogger.jpg',
            category: 'pantalones_deportivos',
            sizes: ['S', 'M', 'L', 'XL']
        },
        {
            id: 'c17',
            name: 'Pantalón Training',
            description: 'Pantalón deportivo para entrenamiento.',
            price: 42.99,
            image: 'imagenes/caballeros/pantalon-training.jpg',
            category: 'pantalones_deportivos',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        },
        {
            id: 'c18',
            name: 'Pantalón Chándal',
            description: 'Pantalón de chándal clásico.',
            price: 37.99,
            image: 'imagenes/caballeros/pantalon-chandal.jpg',
            category: 'pantalones_deportivos',
            sizes: ['S', 'M', 'L', 'XL', 'XXL']
        }
    ]
};

// Datos del administrador
let adminCredentials = {
    username: 'admin',
    password: 'admin123'
};

// Inicialización
window.addEventListener('DOMContentLoaded', () => {
    initializeLocalStorage();
    loadProducts();
    checkSession();
    setupEnterKeyListeners();
});

// Inicializar localStorage
function initializeLocalStorage() {
    if (!localStorage.getItem('jessjael_users')) {
        localStorage.setItem('jessjael_users', JSON.stringify({}));
    }
    if (!localStorage.getItem('jessjael_orders')) {
        localStorage.setItem('jessjael_orders', JSON.stringify([]));
    }
    if (!localStorage.getItem('jessjael_sent_orders')) {
        localStorage.setItem('jessjael_sent_orders', JSON.stringify([]));
    }
    if (!localStorage.getItem('jessjael_messages')) {
        localStorage.setItem('jessjael_messages', JSON.stringify([]));
    }
    if (!localStorage.getItem('jessjael_admin')) {
        localStorage.setItem('jessjael_admin', JSON.stringify(adminCredentials));
    } else {
        adminCredentials = JSON.parse(localStorage.getItem('jessjael_admin'));
    }
}

// Configurar listeners para la tecla Enter en formularios
function setupEnterKeyListeners() {
    // Login form
    document.getElementById('loginUsername').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') login();
    });
    document.getElementById('loginPassword').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') login();
    });

    // Register form
    document.getElementById('registerUsername').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') register();
    });
    document.getElementById('registerPassword').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') register();
    });
    document.getElementById('confirmPassword').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') register();
    });

    // Contact form
    document.getElementById('contactName').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') enviarMensaje();
    });
    document.getElementById('contactEmail').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') enviarMensaje();
    });

    // Finalize order modal
    document.getElementById('customerFirstName').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') submitFinalOrder();
    });
    document.getElementById('customerLastName').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') submitFinalOrder();
    });
    document.getElementById('customerPhone').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') submitFinalOrder();
    });
    document.getElementById('customerEmail').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') submitFinalOrder();
    });
    document.getElementById('customerLocation').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') submitFinalOrder();
    });
}

// Sistema de Autenticación
function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    if (tab === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    } else {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    }
}

function register() {
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (!username || !password || !confirmPassword) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    if (username.toLowerCase() === adminCredentials.username.toLowerCase()) {
        showNotification('Este nombre de usuario no está disponible', 'error');
        return;
    }
    
    try {
        const users = JSON.parse(localStorage.getItem('jessjael_users'));
        
        if (users[username]) {
            showNotification('El usuario ya existe. Intenta con otro nombre', 'error');
            return;
        }
        
        users[username] = {
            username: username,
            password: password,
            isAdmin: false,
            registeredAt: new Date().toISOString()
        };
        
        localStorage.setItem('jessjael_users', JSON.stringify(users));
        
        showNotification('¡Cuenta creada exitosamente! Ahora puedes iniciar sesión', 'success');
        
        document.getElementById('registerUsername').value = '';
        document.getElementById('registerPassword').value = '';
        document.getElementById('confirmPassword').value = '';
        
        const loginTab = document.querySelector('.tab-btn');
        const registerTab = document.querySelectorAll('.tab-btn')[1];
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        document.getElementById('loginForm').classList.add('active');
        document.getElementById('registerForm').classList.remove('active');
        
    } catch (error) {
        console.error('Error al registrar:', error);
        showNotification('Error al crear la cuenta. Por favor intenta de nuevo.', 'error');
    }
}

function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!username || !password) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    try {
        if (username === adminCredentials.username && password === adminCredentials.password) {
            currentUser = {
                username: adminCredentials.username,
                isAdmin: true
            };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showMainPage();
            showNotification('¡Bienvenido Admin!', 'success');
            return;
        }
        
        const users = JSON.parse(localStorage.getItem('jessjael_users'));
        const user = users[username];
        
        if (!user) {
            showNotification('Usuario no encontrado', 'error');
            return;
        }
        
        if (user.password !== password) {
            showNotification('Contraseña incorrecta', 'error');
            return;
        }
        
        currentUser = {
            username: user.username,
            isAdmin: false
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        loadUserCart();
        showMainPage();
        showNotification(`¡Bienvenido ${user.username}!`, 'success');
        
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        showNotification('Error al iniciar sesión. Intenta de nuevo.', 'error');
    }
}

function logout() {
    currentUser = null;
    cart = [];
    localStorage.removeItem('currentUser');
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('mainPage').classList.remove('active');
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
    showNotification('Sesión cerrada', 'success');
}

function checkSession() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        loadUserCart();
        showMainPage();
    }
}

function showMainPage() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('mainPage').classList.add('active');
    document.getElementById('userDisplay').textContent = `👤 ${currentUser.username}`;
    
    if (currentUser.isAdmin) {
        document.getElementById('adminBtn').style.display = 'block';
    }
    
    updateCartBadge();
}

// Navegación
function showSection(section) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(s => s.classList.remove('active'));
    
    const sectionMap = {
        'home': 'homeSection',
        'damas': 'damasSection',
        'caballeros': 'caballerosSection',
        'cart': 'cartSection',
        'contacto': 'contactoSection',
        'admin': 'adminSection',
        'profile': 'profileSection'
    };
    
    document.getElementById(sectionMap[section]).classList.add('active');
    
    if (section === 'cart') {
        displayCart();
    }
    
    if (section === 'admin' && currentUser.isAdmin) {
        loadAdminData();
    }
    
    if (section === 'profile') {
        document.getElementById('profileUsername').textContent = currentUser.username;
    }
}

// Productos y Filtros
function loadProducts() {
    filterDamas('todas');
    filterCaballeros('todos');
}

function filterDamas(category) {
    currentDamasFilter = category;
    const container = document.getElementById('damasProducts');
    const buttons = document.querySelectorAll('#damasSection .category-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    try { event.target.classList.add('active'); } catch(e){}
    
    let filteredProducts = products.damas;
    if (category !== 'todas') {
        filteredProducts = products.damas.filter(p => p.category === category);
    }
    
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function filterCaballeros(category) {
    currentCaballerosFilter = category;
    const container = document.getElementById('caballerosProducts');
    const buttons = document.querySelectorAll('#caballerosSection .category-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    try { event.target.classList.add('active'); } catch(e){}
    
    let filteredProducts = products.caballeros;
    if (category !== 'todos') {
        filteredProducts = products.caballeros.filter(p => p.category === category);
    }
    
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const sizesText = product.sizes.join(', ');
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="product-sizes"><strong>Tallas:</strong> ${sizesText}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button onclick="addToCart('${product.id}')">Agregar al Carrito 🛒</button>
            </div>
        </div>
    `;
}

// Carrito de Compras
function addToCart(productId) {
    const allProducts = [...products.damas, ...products.caballeros];
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveUserCart();
    updateCartBadge();
    showNotification(`${product.name} agregado al carrito`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveUserCart();
    updateCartBadge();
    displayCart();
    showNotification('Producto eliminado del carrito', 'success');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveUserCart();
    displayCart();
}

function displayCart() {
    const cartContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; padding: 40px; color: #9ca3af;">Tu carrito está vacío</p>';
        cartTotal.innerHTML = '';
        document.getElementById('finalizarBtn').style.display = 'none';
        return;
    }
    
    let total = 0;
    cartContainer.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h3><img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px; margin-right: 10px; vertical-align: middle;"> ${item.name}</h3>
                    <p>Precio: $${item.price.toFixed(2)}</p>
                    <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span style="font-weight: bold; font-size: 1.2rem;">${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', 1)">+</button>
                    <button onclick="removeFromCart('${item.id}')" style="background: #ef4444; color: white;">Eliminar</button>
                </div>
            </div>
        `;
    }).join('');
    
    cartTotal.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
    document.getElementById('finalizarBtn').style.display = 'block';
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function saveUserCart() {
    if (!currentUser || currentUser.isAdmin) return;
    localStorage.setItem(`cart_${currentUser.username}`, JSON.stringify(cart));
}

function loadUserCart() {
    if (!currentUser || currentUser.isAdmin) return;
    const savedCart = localStorage.getItem(`cart_${currentUser.username}`);
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartBadge();
    }
}

// Finalizar pedido
function finalizarPedido() {
    if (!currentUser) {
        showNotification('Debes iniciar sesión para finalizar el pedido', 'error');
        return;
    }
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }
    openFinalizeModal();
}

function openFinalizeModal() {
    document.getElementById('finalizeModal').style.display = 'block';
}

function closeFinalizeModal() {
    document.getElementById('finalizeModal').style.display = 'none';
    document.getElementById('customerFirstName').value = '';
    document.getElementById('customerLastName').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('customerEmail').value = '';
    document.getElementById('customerLocation').value = '';
    document.getElementById('customerNotes').value = '';
}

function submitFinalOrder() {
    const firstName = document.getElementById('customerFirstName').value.trim();
    const lastName = document.getElementById('customerLastName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const location = document.getElementById('customerLocation').value.trim();
    const notes = document.getElementById('customerNotes').value.trim();

    if (!firstName || !lastName || !phone || !email || !location) {
        showNotification('Por favor completa todos los campos requeridos', 'error');
        return;
    }

    try {
        const order = {
            username: currentUser.username,
            items: cart,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            date: new Date().toISOString(),
            status: 'Pendiente',
            customer: {
                firstName,
                lastName,
                phone,
                email,
                location,
                notes
            }
        };

        const orders = JSON.parse(localStorage.getItem('jessjael_orders'));
        orders.push(order);
        localStorage.setItem('jessjael_orders', JSON.stringify(orders));

        cart = [];
        saveUserCart();
        updateCartBadge();
        displayCart();

        closeFinalizeModal();
        showNotification('¡Pedido realizado con éxito! Te contactaremos pronto.', 'success');
    } catch (error) {
        console.error('Error al finalizar pedido:', error);
        showNotification('Error al procesar el pedido. Intenta de nuevo.', 'error');
    }
}

// Contacto
function enviarMensaje() {
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    if (!name || !email || !message) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    try {
        const messageData = {
            from: currentUser ? currentUser.username : 'visitante',
            name: name,
            email: email,
            message: message,
            date: new Date().toISOString()
        };
        
        const messages = JSON.parse(localStorage.getItem('jessjael_messages'));
        messages.push(messageData);
        localStorage.setItem('jessjael_messages', JSON.stringify(messages));
        
        document.getElementById('contactName').value = '';
        document.getElementById('contactEmail').value = '';
        document.getElementById('contactMessage').value = '';
        
        showNotification('¡Mensaje enviado! Te responderemos pronto.', 'success');
    } catch (error) {
        console.error('Error al enviar mensaje:', error);
        showNotification('Error al enviar mensaje. Intenta de nuevo.', 'error');
    }
}

// Cambio de Credenciales - Usuarios
function showChangeCredentials() {
    document.getElementById('changeCredentialsModal').style.display = 'block';
}

function closeChangeCredentials() {
    document.getElementById('changeCredentialsModal').style.display = 'none';
    document.getElementById('currentPassword').value = '';
    document.getElementById('newUsername').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmNewPassword').value = '';
}

function updateCredentials() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newUsername = document.getElementById('newUsername').value.trim();
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    
    if (!currentPassword) {
        showNotification('Por favor ingresa tu contraseña actual', 'error');
        return;
    }
    
    try {
        const users = JSON.parse(localStorage.getItem('jessjael_users'));
        const user = users[currentUser.username];
        
        if (!user || user.password !== currentPassword) {
            showNotification('Contraseña actual incorrecta', 'error');
            return;
        }
        
        if (newPassword && newPassword !== confirmNewPassword) {
            showNotification('Las nuevas contraseñas no coinciden', 'error');
            return;
        }
        
        if (newPassword && newPassword.length < 6) {
            showNotification('La nueva contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }
        
        if (newUsername && newUsername !== currentUser.username) {
            if (users[newUsername]) {
                showNotification('El nuevo nombre de usuario ya existe', 'error');
                return;
            }
            
            if (newUsername.toLowerCase() === adminCredentials.username.toLowerCase()) {
                showNotification('Este nombre de usuario no está disponible', 'error');
                return;
            }
            
            const oldCartKey = `cart_${currentUser.username}`;
            const cartData = localStorage.getItem(oldCartKey);
            if (cartData) {
                localStorage.setItem(`cart_${newUsername}`, cartData);
                localStorage.removeItem(oldCartKey);
            }
            
            const orders = JSON.parse(localStorage.getItem('jessjael_orders'));
            orders.forEach(order => {
                if (order.username === currentUser.username) {
                    order.username = newUsername;
                }
            });
            localStorage.setItem('jessjael_orders', JSON.stringify(orders));
            
            const messages = JSON.parse(localStorage.getItem('jessjael_messages'));
            messages.forEach(msg => {
                if (msg.from === currentUser.username) {
                    msg.from = newUsername;
                }
            });
            localStorage.setItem('jessjael_messages', JSON.stringify(messages));
            
            user.username = newUsername;
            users[newUsername] = user;
            delete users[currentUser.username];
            
            currentUser.username = newUsername;
        }
        
        if (newPassword) {
            user.password = newPassword;
        }
        
        localStorage.setItem('jessjael_users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        document.getElementById('userDisplay').textContent = `👤 ${currentUser.username}`;
        document.getElementById('profileUsername').textContent = currentUser.username;
        
        closeChangeCredentials();
        showNotification('¡Credenciales actualizadas exitosamente!', 'success');
        
    } catch (error) {
        console.error('Error al actualizar credenciales:', error);
        showNotification('Error al actualizar credenciales. Intenta de nuevo.', 'error');
    }
}

// Cambio de Credenciales - Admin
function updateAdminCredentials() {
    const currentPassword = document.getElementById('adminCurrentPassword').value;
    const newUsername = document.getElementById('adminNewUsername').value.trim();
    const newPassword = document.getElementById('adminNewPassword').value;
    const confirmNewPassword = document.getElementById('adminConfirmNewPassword').value;
    
    if (!currentPassword) {
        showNotification('Por favor ingresa tu contraseña actual', 'error');
        return;
    }
    
    if (currentPassword !== adminCredentials.password) {
        showNotification('Contraseña actual incorrecta', 'error');
        return;
    }
    
    if (newPassword && newPassword !== confirmNewPassword) {
        showNotification('Las nuevas contraseñas no coinciden', 'error');
        return;
    }
    
    if (newPassword && newPassword.length < 6) {
        showNotification('La nueva contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    if (newUsername) {
        adminCredentials.username = newUsername;
        currentUser.username = newUsername;
    }
    
    if (newPassword) {
        adminCredentials.password = newPassword;
    }
    
    localStorage.setItem('jessjael_admin', JSON.stringify(adminCredentials));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    document.getElementById('userDisplay').textContent = `👤 ${currentUser.username}`;
    
    document.getElementById('adminCurrentPassword').value = '';
    document.getElementById('adminNewUsername').value = '';
    document.getElementById('adminNewPassword').value = '';
    document.getElementById('adminConfirmNewPassword').value = '';
    
    showNotification('¡Credenciales de administrador actualizadas exitosamente!', 'success');
}

// Panel de Administración
function switchAdminTab(tab) {
    const tabs = document.querySelectorAll('.admin-tab-btn');
    const contents = document.querySelectorAll('.admin-content');
    
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    
    event.target.classList.add('active');
    
    if (tab === 'usuarios') {
        document.getElementById('adminUsuarios').classList.add('active');
    } else if (tab === 'pedidos') {
        document.getElementById('adminPedidos').classList.add('active');
    } else if (tab === 'enviados') {
        document.getElementById('adminEnviados').classList.add('active');
    } else if (tab === 'mensajes') {
        document.getElementById('adminMensajes').classList.add('active');
    } else if (tab === 'credentials') {
        document.getElementById('adminCredentials').classList.add('active');
    }
}

function loadAdminData() {
    loadUsuarios();
    loadPedidos();
    loadEnviados();
    loadMensajes();
}

function loadUsuarios() {
    const container = document.getElementById('adminUsuarios');
    
    try {
        const users = JSON.parse(localStorage.getItem('jessjael_users'));
        const userArray = Object.values(users);
        
        if (userArray.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay usuarios registrados</p>';
            return;
        }
        
        container.innerHTML = `
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Usuario</th>
                        <th>Fecha de Registro</th>
                        <th>Tipo</th>
                    </tr>
                </thead>
                <tbody>
                    ${userArray.map(user => `
                        <tr>
                            <td>${user.username}</td>
                            <td>${new Date(user.registeredAt).toLocaleString()}</td>
                            <td>${user.isAdmin ? 'Admin' : 'Cliente'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } catch (error) {
        console.error('Error al cargar usuarios:', error);
        container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay usuarios registrados</p>';
    }
}

function loadPedidos() {
    const container = document.getElementById('adminPedidos');

    try {
        const orders = JSON.parse(localStorage.getItem('jessjael_orders'));

        if (orders.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay pedidos pendientes</p>';
            return;
        }

        orders.sort((a, b) => new Date(b.date) - new Date(a.date));

        container.innerHTML = `
            <div style="margin-bottom: 20px; text-align: right;">
                <button onclick="deleteAllOrders()" style="padding: 10px 20px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">🗑️ Eliminar Todos los Pedidos</button>
            </div>
            <div style="display: flex; flex-direction: column; gap: 20px;">
                ${orders.map((order, index) => `
                    <div style="background: #f3f4f6; padding: 20px; border-radius: 10px;">
                        <h3 style="color: #8b5cf6; margin-bottom: 10px;">
                            Cliente: ${order.username}
                        </h3>
                        <p style="margin-bottom: 10px;">
                            <strong>Fecha:</strong> ${new Date(order.date).toLocaleString()}
                        </p>
                        <p style="margin-bottom: 10px;">
                            <strong>Estado:</strong> ${order.status}
                        </p>
                        <p style="margin-bottom: 10px;">
                            <strong>Total:</strong> ${order.total.toFixed(2)}
                        </p>
                        ${order.customer ? `
                            <div style="margin-top:10px; background:white; padding:12px; border-radius:8px;">
                                <strong>Datos de contacto:</strong>
                                <p style="margin:6px 0;"><strong>Nombre:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
                                <p style="margin:6px 0;"><strong>Teléfono:</strong> ${order.customer.phone}</p>
                                <p style="margin:6px 0;"><strong>Email:</strong> ${order.customer.email}</p>
                                <p style="margin:6px 0;"><strong>Ubicación:</strong> ${order.customer.location}</p>
                                ${order.customer.notes ? `<p style="margin:6px 0;"><strong>Observaciones:</strong> ${order.customer.notes}</p>` : ''}
                            </div>
                        ` : ''}
                        <div style="margin-top: 15px;">
                            <strong>Productos:</strong>
                            <ul style="margin-top: 10px;">
                                ${order.items.map(item => `
                                    <li style="margin-bottom: 5px;">
                                        <img src="${item.image}" alt="${item.name}" style="width: 30px; height: 30px; object-fit: cover; border-radius: 4px; vertical-align: middle; margin-right: 8px;">
                                        ${item.name} - Cantidad: ${item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        <div style="margin-top: 15px; text-align: right;">
                            <button onclick="markOrderAsSent(${index})" style="padding: 8px 16px; background: #10b981; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">✅ Pedido Enviado</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } catch (error) {
        console.error('Error al cargar pedidos:', error);
        container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay pedidos pendientes</p>';
    }
}

function loadEnviados() {
    const container = document.getElementById('adminEnviados');

    try {
        const sentOrders = JSON.parse(localStorage.getItem('jessjael_sent_orders'));

        if (sentOrders.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay pedidos enviados</p>';
            return;
        }

        sentOrders.sort((a, b) => new Date(b.sentDate) - new Date(a.sentDate));

        container.innerHTML = `
            <div style="margin-bottom: 20px; text-align: right;">
                <button onclick="deleteAllSentOrders()" style="padding: 10px 20px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">🗑️ Eliminar Todos los Enviados</button>
            </div>
            <div style="display: flex; flex-direction: column; gap: 20px;">
                ${sentOrders.map((order, index) => `
                    <div style="background: #f0fdf4; padding: 20px; border-radius: 10px; border: 2px solid #10b981;">
                        <h3 style="color: #10b981; margin-bottom: 10px;">
                            ✅ Cliente: ${order.username}
                        </h3>
                        <p style="margin-bottom: 10px;">
                            <strong>Fecha del Pedido:</strong> ${new Date(order.date).toLocaleString()}
                        </p>
                        <p style="margin-bottom: 10px;">
                            <strong>Fecha de Envío:</strong> ${new Date(order.sentDate).toLocaleString()}
                        </p>
                        <p style="margin-bottom: 10px;">
                            <strong>Estado:</strong> Enviado
                        </p>
                        <p style="margin-bottom: 10px;">
                            <strong>Total:</strong> ${order.total.toFixed(2)}
                        </p>
                        ${order.customer ? `
                            <div style="margin-top:10px; background:white; padding:12px; border-radius:8px;">
                                <strong>Datos de contacto:</strong>
                                <p style="margin:6px 0;"><strong>Nombre:</strong> ${order.customer.firstName} ${order.customer.lastName}</p>
                                <p style="margin:6px 0;"><strong>Teléfono:</strong> ${order.customer.phone}</p>
                                <p style="margin:6px 0;"><strong>Email:</strong> ${order.customer.email}</p>
                                <p style="margin:6px 0;"><strong>Ubicación:</strong> ${order.customer.location}</p>
                                ${order.customer.notes ? `<p style="margin:6px 0;"><strong>Observaciones:</strong> ${order.customer.notes}</p>` : ''}
                            </div>
                        ` : ''}
                        <div style="margin-top: 15px;">
                            <strong>Productos:</strong>
                            <ul style="margin-top: 10px;">
                                ${order.items.map(item => `
                                    <li style="margin-bottom: 5px;">
                                        <img src="${item.image}" alt="${item.name}" style="width: 30px; height: 30px; object-fit: cover; border-radius: 4px; vertical-align: middle; margin-right: 8px;">
                                        ${item.name} - Cantidad: ${item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        <div style="margin-top: 15px; text-align: right;">
                            <button onclick="deleteSentOrder(${index})" style="padding: 8px 16px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">🗑️ Eliminar Registro</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } catch (error) {
        console.error('Error al cargar pedidos enviados:', error);
        container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay pedidos enviados</p>';
    }
}

function loadMensajes() {
    const container = document.getElementById('adminMensajes');

    try {
        const messages = JSON.parse(localStorage.getItem('jessjael_messages'));

        if (messages.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay mensajes</p>';
            return;
        }

        messages.sort((a, b) => new Date(b.date) - new Date(a.date));

        container.innerHTML = `
            <div style="margin-bottom: 20px; text-align: right;">
                <button onclick="deleteAllMessages()" style="padding: 10px 20px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">🗑️ Eliminar Todos los Mensajes</button>
            </div>
            <div style="display: flex; flex-direction: column; gap: 20px;">
                ${messages.map((msg, index) => `
                    <div style="background: #f3f4f6; padding: 20px; border-radius: 10px;">
                        <h3 style="color: #8b5cf6; margin-bottom: 10px;">
                            De: ${msg.from}
                        </h3>
                        <p style="margin-bottom: 5px;">
                            <strong>Nombre:</strong> ${msg.name}
                        </p>
                        <p style="margin-bottom: 5px;">
                            <strong>Email:</strong> ${msg.email}
                        </p>
                        <p style="margin-bottom: 10px;">
                            <strong>Fecha:</strong> ${new Date(msg.date).toLocaleString()}
                        </p>
                        <div style="background: white; padding: 15px; border-radius: 8px; margin-top: 10px;">
                            <strong>Mensaje:</strong>
                            <p style="margin-top: 8px;">${msg.message}</p>
                        </div>
                        <div style="margin-top: 15px; text-align: right;">
                            <button onclick="deleteMessage(${index})" style="padding: 8px 16px; background: #ef4444; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">🗑️ Eliminar Mensaje</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    } catch (error) {
        console.error('Error al cargar mensajes:', error);
        container.innerHTML = '<p style="text-align: center; padding: 40px;">No hay mensajes</p>';
    }
}

// Funciones de gestión de pedidos
function markOrderAsSent(index) {
    if (!confirm('¿Marcar este pedido como enviado?')) {
        return;
    }

    try {
        const orders = JSON.parse(localStorage.getItem('jessjael_orders'));
        const sentOrders = JSON.parse(localStorage.getItem('jessjael_sent_orders'));
        
        const order = orders[index];
        order.sentDate = new Date().toISOString();
        order.status = 'Enviado';
        
        sentOrders.push(order);
        orders.splice(index, 1);
        
        localStorage.setItem('jessjael_orders', JSON.stringify(orders));
        localStorage.setItem('jessjael_sent_orders', JSON.stringify(sentOrders));
        
        loadPedidos();
        loadEnviados();
        showNotification('Pedido marcado como enviado', 'success');
    } catch (error) {
        console.error('Error al marcar pedido como enviado:', error);
        showNotification('Error al actualizar pedido', 'error');
    }
}

function deleteAllOrders() {
    if (!confirm('¿Estás seguro de que deseas eliminar TODOS los pedidos pendientes? Esta acción no se puede deshacer.')) {
        return;
    }

    try {
        localStorage.setItem('jessjael_orders', JSON.stringify([]));
        loadPedidos();
        showNotification('Todos los pedidos han sido eliminados', 'success');
    } catch (error) {
        console.error('Error al eliminar pedidos:', error);
        showNotification('Error al eliminar pedidos', 'error');
    }
}

function deleteSentOrder(index) {
    if (!confirm('¿Estás seguro de que deseas eliminar este registro de envío?')) {
        return;
    }

    try {
        const sentOrders = JSON.parse(localStorage.getItem('jessjael_sent_orders'));
        sentOrders.splice(index, 1);
        localStorage.setItem('jessjael_sent_orders', JSON.stringify(sentOrders));
        loadEnviados();
        showNotification('Registro eliminado correctamente', 'success');
    } catch (error) {
        console.error('Error al eliminar registro:', error);
        showNotification('Error al eliminar registro', 'error');
    }
}

function deleteAllSentOrders() {
    if (!confirm('¿Estás seguro de que deseas eliminar TODOS los registros de envíos? Esta acción no se puede deshacer.')) {
        return;
    }

    try {
        localStorage.setItem('jessjael_sent_orders', JSON.stringify([]));
        loadEnviados();
        showNotification('Todos los registros han sido eliminados', 'success');
    } catch (error) {
        console.error('Error al eliminar registros:', error);
        showNotification('Error al eliminar registros', 'error');
    }
}

function deleteMessage(index) {
    if (!confirm('¿Estás seguro de que deseas eliminar este mensaje?')) {
        return;
    }

    try {
        const messages = JSON.parse(localStorage.getItem('jessjael_messages'));
        messages.splice(index, 1);
        localStorage.setItem('jessjael_messages', JSON.stringify(messages));
        loadMensajes();
        showNotification('Mensaje eliminado correctamente', 'success');
    } catch (error) {
        console.error('Error al eliminar mensaje:', error);
        showNotification('Error al eliminar mensaje', 'error');
    }
}

function deleteAllMessages() {
    if (!confirm('¿Estás seguro de que deseas eliminar TODOS los mensajes? Esta acción no se puede deshacer.')) {
        return;
    }

    try {
        localStorage.setItem('jessjael_messages', JSON.stringify([]));
        loadMensajes();
        showNotification('Todos los mensajes han sido eliminados', 'success');
    } catch (error) {
        console.error('Error al eliminar mensajes:', error);
        showNotification('Error al eliminar mensajes', 'error');
    }
}

// Notificaciones
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}