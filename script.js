// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
let mobileMenuOpen = false;

mobileMenuBtn.addEventListener('click', () => {
    mobileMenuOpen = !mobileMenuOpen;
    mobileMenu.classList.toggle('active');
    
    // Change button icon using Font Awesome
    if (mobileMenuOpen) {
        mobileMenuBtn.innerHTML = '<i class="fas fa-times fa-2x"></i>';
    } else {
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars fa-2x"></i>';
    }
});

// Close mobile menu when clicking links
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuOpen = false;
        mobileMenu.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars fa-2x"></i>';
    });
});

// Header Scroll Effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Handle smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Product card interactions
document.querySelectorAll('.product-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const productCard = btn.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        
        // Simple modal or alert for now
        alert(`Detalles del producto: ${productName}\n\nFunción de detalles coming soon!`);
    });
});

// Order form submission
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(orderForm);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <h3>¡Pedido Recibido!</h3>
            <p>Gracias por tu pedido. Nos pondremos en contacto contigo pronto para confirmar los detalles.</p>
            <button onclick="this.parentElement.remove()">Cerrar</button>
        `;
        
        orderForm.parentElement.appendChild(successMessage);
        orderForm.reset();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            if (successMessage.parentElement) {
                successMessage.remove();
            }
        }, 5000);
    });
}

// Add success message styles
const successStyles = document.createElement('style');
successStyles.textContent = `
    .success-message {
        background: linear-gradient(135deg, var(--color-gold), var(--color-gold-light));
        color: var(--color-rich-black);
        padding: var(--spacing-md);
        border-radius: var(--radius-md);
        margin-top: var(--spacing-md);
        text-align: center;
        animation: slideIn 0.5s ease;
    }
    
    .success-message h3 {
        font-family: var(--font-primary);
        font-size: 1.5rem;
        margin-bottom: var(--spacing-sm);
    }
    
    .success-message p {
        margin-bottom: var(--spacing-md);
    }
    
    .success-message button {
        background: var(--color-rich-black);
        color: var(--color-gold);
        border: none;
        padding: var(--spacing-xs) var(--spacing-sm);
        border-radius: var(--radius-sm);
        cursor: pointer;
        font-weight: 600;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(successStyles);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.product-card, .step, .stat');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add hover effects to product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.backgroundPositionY = `${scrolled * 0.3}px`;
    }
});

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', () => {
        img.style.opacity = '1';
    });
    
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
});

// Form validation enhancements
const inputs = document.querySelectorAll('input, select, textarea');
inputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.hasAttribute('required') && !input.value) {
            input.style.borderColor = '#ff4444';
        } else {
            input.style.borderColor = '';
        }
    });
    
    input.addEventListener('focus', () => {
        input.style.borderColor = 'var(--color-gold)';
    });
});

// Add smooth reveal for sections
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
});

// Add visible class styles
const visibleStyles = document.createElement('style');
visibleStyles.textContent = `
    section.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(visibleStyles);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial animations
    setTimeout(() => {
        document.querySelector('.hero').classList.add('visible');
    }, 100);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenuOpen) {
        mobileMenuOpen = false;
        mobileMenu.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars fa-2x"></i>';
    }
});

// Performance optimization - Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
const debouncedScrollHandler = debounce(() => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Parallax effect
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        heroContent.style.transform = `translateY(${currentScroll * 0.5}px)`;
        hero.style.backgroundPositionY = `${currentScroll * 0.3}px`;
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ===================================
// PRODUCT DATA & CATALOG SYSTEM
// ===================================

// Product database
const products = [
    {
        id: 1,
        name: 'Ramo Elegante',
        category: 'ramos',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1561883968-fe5e9bd8c6d6?w=400',
        shortDescription: 'Ramo clásico con rosas y lirios, perfecto para cualquier ocasión especial',
        fullDescription: 'Un ramo elegante y sofisticado que combina la belleza clásica de las rosas rojas con la delicadeza de los lirios blancos. Perfecto para aniversarios, cumpleaños o simplemente para expresar tus sentimientos más sinceros. Cada flor es seleccionada a mano para garantizar frescura y calidad excepcional.',
        features: ['12 rosas rojas', '6 lirios blancos', 'Follaje verde', 'Empaque de lujo', 'Tarjeta personalizada']
    },
    {
        id: 2,
        name: 'Ramo Romántico',
        category: 'ramos',
        price: 124.99,
        image: 'https://images.unsplash.com/photo-1558618667-f6749cd5c3a4?w=400',
        shortDescription: 'Combinación perfecta de tulipanes y claveles para expresar tu amor',
        fullDescription: 'Diseñado para capturar la esencia del amor romántico, este ramo combina vibrantes tulipanes rojos con claveles rosados en una armonía perfecta. Ideal para San Valentín, aniversarios o cuando quieras decir "te amo" de una manera inolvidable.',
        features: ['15 tulipanes rojos', '10 claveles rosados', 'Baby breath', 'Cinta de seda', 'Perfume floral']
    },
    {
        id: 3,
        name: 'Ramo Exótico',
        category: 'ramos',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
        shortDescription: 'Flores tropicales únicas que transportan a lugares lejanos y paradisíacos',
        fullDescription: 'Una explosión de colores y texturas tropicales que incluye orquídeas, aves del paraíso y heliconias. Perfecto para quienes buscan algo único y diferente que destaque por su originalidad y belleza exótica.',
        features: ['3 orquídeas', '2 aves del paraíso', '4 heliconias', 'Hojas tropicales', 'Base de bambú']
    },
    {
        id: 4,
        name: 'Centro de Mesa',
        category: 'centros',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1563241161-12e972549b6c?w=400',
        shortDescription: 'Arreglo floral elegante para decorar tus eventos especiales',
        fullDescription: 'Un centro de mesa espectacular que sirve como punto focal en cualquier evento. Combina flores de temporada con elementos decorativos para crear una atmósfera sofisticada y elegante. Perfecto para bodas, cenas formales o eventos corporativos.',
        features: ['Arreglo redondo', 'Flores de temporada', 'Velas decorativas', 'Base cristal', 'Duración 5-7 días']
    },
    {
        id: 5,
        name: 'Corona Floral',
        category: 'coronas',
        price: 179.99,
        image: 'https://images.unsplash.com/photo-1596498148823-2b8c8c0b1b3f?w=400',
        shortDescription: 'Hermosa corona de flores frescas, ideal para bodas y eventos especiales',
        fullDescription: 'Una corona floral delicada y elegante perfecta para bodas, quinceañeras o eventos especiales. Diseñada con flores frescas que complementan cualquier vestido y peinado, creando un look etéreo y romántico.',
        features: ['Frescas', 'Ajustable', 'Cinta de satén', 'Hasta 20cm', 'Duración 1 día']
    },
    {
        id: 6,
        name: 'Ramo Minimalista',
        category: 'ramos',
        price: 94.99,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
        shortDescription: 'Diseño moderno y elegante con flores selectas y follaje delicado',
        fullDescription: 'Para quienes aprecian la simplicidad elegante, este ramo minimalista combina pocas flores seleccionadas con follaje delicado en un diseño moderno y sofisticado. Perfecto para oficinas, hogares contemporáneos o como regalo sutil pero impactante.',
        features: ['5 flores principales', 'Follaje eucalipto', 'Envolver kraft', 'Minimalista', 'Larga duración']
    },
    {
        id: 7,
        name: 'Arreglo de Bodas',
        category: 'arreglos',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1526045491047-9bf0e51c3b3f?w=400',
        shortDescription: 'Arreglo floral magnífico para ceremonias de boda',
        fullDescription: 'Un arreglo floral espectacular diseñado específicamente para ceremonias de boda. Combina flores blancas y cremas en cascada para crear un ambiente romántico y solemne. Incluye pedestal y decoración complementaria.',
        features: ['Grande', 'Blanco y crema', 'Pedestal incluido', 'Cascade', 'Premium']
    },
    {
        id: 8,
        name: 'Canasta de Flores',
        category: 'arreglos',
        price: 159.99,
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
        shortDescription: 'Hermosa canasta con arreglo floral variado',
        fullDescription: 'Una encantadora canasta decorada con una variedad de flores frescas y follaje. Perfecta como regalo de inauguración, agradecimiento o para decorar cualquier espacio con un toque natural y acogedor.',
        features: ['Canasta rústica', 'Mix de flores', 'Alta', 'Larga duración', 'Regalo perfecto']
    },
    {
        id: 9,
        name: 'Ramo de Girasoles',
        category: 'ramos',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1597752264253-13ac2e622fb5?w=400',
        shortDescription: 'Ramo alegre y vibrante con girasoles y flores de campo',
        fullDescription: 'Un ramo que irradia alegría y positivismo con brillantes girasoles acompañados de flores de campo en tonos amarillos y naranjas. Perfecto para levantar el ánimo y celebrar la vida con colores vibrantes.',
        features: ['8 girasoles', 'Flores de campo', 'Alegre', 'Veraniego', 'Económico']
    }
];

// Cart management
let cart = JSON.parse(localStorage.getItem('florArtesanal_cart')) || [];
let currentProduct = null;
let currentFilter = 'all';
let currentSearch = '';
let displayedProducts = 6;

// ===================================
// CATALOG FUNCTIONALITY
// ===================================

// Initialize catalog
function initCatalog() {
    loadAllProducts();
    setupEventListeners();
    updateCartCount();
}

// Load all products in the full catalog
function loadAllProducts() {
    const grid = document.getElementById('allProductsGrid');
    if (!grid) return;
    
    let filteredProducts = products;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === currentFilter);
    }
    
    // Apply search filter
    if (currentSearch) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
            product.shortDescription.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }
    
    // Limit displayed products
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="product-btn view-details" onclick="showProductModal(${product.id})">Ver Detalles</button>
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.shortDescription}</p>
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Añadir al Carrito
                </button>
            </div>
        </div>
    `).join('');
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = productsToShow.length < filteredProducts.length ? 'block' : 'none';
    }
    
    // Re-add event listeners to new elements
    addCartEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            displayedProducts = 6;
            loadAllProducts();
        });
    }
    
    if (clearSearch) {
        clearSearch.addEventListener('click', () => {
            currentSearch = '';
            if (searchInput) searchInput.value = '';
            displayedProducts = 6;
            loadAllProducts();
        });
    }
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.category;
            displayedProducts = 6;
            loadAllProducts();
        });
    });
    
    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            displayedProducts += 3;
            loadAllProducts();
        });
    }
    
    // Modal controls
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modalClose) {
        modalClose.addEventListener('click', hideProductModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', hideProductModal);
    }
    
    // Cart controls
    const cartToggle = document.getElementById('cartToggle');
    const cartClose = document.getElementById('cartClose');
    
    if (cartToggle) {
        cartToggle.addEventListener('click', toggleCart);
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', toggleCart);
    }
    
    // Quantity controls in modal
    const quantityMinus = document.getElementById('quantityMinus');
    const quantityPlus = document.getElementById('quantityPlus');
    const quantityInput = document.getElementById('quantityInput');
    
    if (quantityMinus) {
        quantityMinus.addEventListener('click', () => updateQuantity(-1));
    }
    
    if (quantityPlus) {
        quantityPlus.addEventListener('click', () => updateQuantity(1));
    }
    
    if (quantityInput) {
        quantityInput.addEventListener('change', (e) => {
            const value = parseInt(e.target.value);
            if (value >= 1 && value <= 10) {
                quantityInput.value = value;
            } else {
                quantityInput.value = 1;
            }
        });
    }
    
    // Add to cart from modal
    const addToCartModal = document.getElementById('addToCartModal');
    if (addToCartModal) {
        addToCartModal.addEventListener('click', () => {
            if (currentProduct) {
                const quantity = parseInt(quantityInput.value) || 1;
                addToCart(currentProduct.id, quantity);
                hideProductModal();
            }
        });
    }
    
    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            alert('Función de checkout coming soon! Por favor contacta directamente para completar tu pedido.');
        });
    }
}

// ===================================
// PRODUCT MODAL
// ===================================

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentProduct = product;
    
    // Update modal content
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalCategory').textContent = getCategoryName(product.category);
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.fullDescription;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    
    // Reset quantity
    document.getElementById('quantityInput').value = 1;
    
    // Show modal
    const modal = document.getElementById('productModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function hideProductModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
    currentProduct = null;
}

function updateQuantity(change) {
    const quantityInput = document.getElementById('quantityInput');
    const currentValue = parseInt(quantityInput.value) || 1;
    const newValue = Math.max(1, Math.min(10, currentValue + change));
    quantityInput.value = newValue;
}

// ===================================
// CART FUNCTIONALITY
// ===================================

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCount();
    renderCart();
    
    // Show feedback
    showAddToCartFeedback(product.name);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartCount();
            renderCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('florArtesanal_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartSummary = document.getElementById('cartSummary');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartSummary.style.display = 'none';
        cartItems.innerHTML = '';
        return;
    }
    
    cartEmpty.style.display = 'none';
    cartSummary.style.display = 'block';
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="cart-quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <input type="number" class="cart-quantity-input" value="${item.quantity}" min="1" max="10" onchange="updateCartQuantity(${item.id}, parseInt(this.value))">
                    <button class="cart-quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
        renderCart();
    }
}

function showAddToCartFeedback(productName) {
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = 'cart-feedback';
    feedback.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${productName} añadido al carrito</span>
    `;
    
    // Style the feedback
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-gold);
        color: var(--color-rich-black);
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 600;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(feedback);
    
    // Remove after 3 seconds
    setTimeout(() => {
        feedback.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (feedback.parentElement) {
                feedback.remove();
            }
        }, 300);
    }, 3000);
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

function getCategoryName(category) {
    const names = {
        'ramos': 'Ramos',
        'centros': 'Centros de Mesa',
        'coronas': 'Coronas',
        'arreglos': 'Arreglos Especiales'
    };
    return names[category] || category;
}

// Add cart event listeners to all add-to-cart buttons
function addCartEventListeners() {
    const addCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addCartButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            addToCart(productId, 1);
        });
    });
    
    // View details buttons
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    viewDetailsButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.closest('.product-card').dataset.productId);
            showProductModal(productId);
        });
    });
}

// ===================================
// INITIALIZATION
// ===================================

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .cart-feedback {
        font-family: var(--font-secondary);
    }
`;
document.head.appendChild(style);

// Show full catalog function
function showFullCatalog() {
    // Hide featured section
    const featured = document.querySelector('.featured');
    if (featured) {
        featured.style.display = 'none';
    }
    
    // Show full catalog
    const fullCatalog = document.getElementById('fullCatalog');
    if (fullCatalog) {
        fullCatalog.style.display = 'block';
        // Scroll to catalog
        fullCatalog.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Load products
    loadAllProducts();
}

// Hide full catalog and show featured
function hideFullCatalog() {
    // Hide full catalog
    const fullCatalog = document.getElementById('fullCatalog');
    if (fullCatalog) {
        fullCatalog.style.display = 'none';
    }
    
    // Show featured section
    const featured = document.querySelector('.featured');
    if (featured) {
        featured.style.display = 'block';
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initCatalog();
    addCartEventListeners();
    
    // Add event listener for hero "Ver Catálogo" button
    const heroButtons = document.querySelectorAll('.hero-buttons .btn-primary');
    heroButtons.forEach(btn => {
        if (btn.textContent.includes('Ver Catálogo') || btn.textContent.includes('Catálogo')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showFullCatalog();
            });
        }
    });
    
    // Add event listener for navigation "Catálogo" link
    const catalogLinks = document.querySelectorAll('a[href="#catalogo"]');
    catalogLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showFullCatalog();
        });
    });
});

console.log('Flor Artesanal - Página cargada exitosamente');
