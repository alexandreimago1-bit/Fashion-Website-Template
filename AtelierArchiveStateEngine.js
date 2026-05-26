// High-Class Curated Product Inventory Matrix
const ATELIER_ARCHIVE_REGISTRY = [
    {
        id: "arch-01",
        title: "Asymmetric Heavy Linen Overcoat",
        collection: "rtw",
        price: 420.00,
        imgUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=90"
    },
    {
        id: "arch-02",
        title: "Monolithic Travertine Low Table",
        collection: "objects",
        price: 1850.00,
        imgUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=90"
    },
    {
        id: "arch-03",
        title: "Raw Japanese Denim Lounge Trouser",
        collection: "rtw",
        price: 290.00,
        imgUrl: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=90"
    },
    {
        id: "arch-04",
        title: "Sculpted Solid Ash Dining Monolith",
        collection: "objects",
        price: 2400.00,
        imgUrl: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&w=700&q=90"
    }
];

// Vector Memory Array Storage
let luxuryShoppingBag = [];
let currentActiveCollectionFilter = "all";

// Cache Core Interface Targets
const editorialCatalogGrid = document.getElementById('editorialCatalogGrid');
const bagGlobalCount = document.getElementById('bagGlobalCount');
const bagPanelItemCount = document.getElementById('bagPanelItemCount');
const bagItemsListContainer = document.getElementById('bagItemsListContainer');
const bagSubtotalDisplay = document.getElementById('bagSubtotalDisplay');
const bagFlyoutSidebar = document.getElementById('bagFlyoutSidebar');

const bagPanelTrigger = document.getElementById('bagPanelTrigger');
const bagCloseBtn = document.getElementById('bagCloseBtn');
const architectureNavLinks = document.querySelectorAll('.nav-arch-link');
const scrollDiscoverBtn = document.getElementById('scrollDiscoverBtn');

// New Authentication Modal Selectors
const authPortalTrigger = document.getElementById('authPortalTrigger');
const authPortalModal = document.getElementById('authPortalModal');
const authCloseBtn = document.getElementById('authCloseBtn');
const loginFormState = document.getElementById('loginFormState');
const registerFormState = document.getElementById('registerFormState');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const loginFormAction = document.getElementById('loginFormAction');
const registerFormAction = document.getElementById('registerFormAction');

function initializeStudioArchive() {
    renderStudioCatalog();
    bindStudioActionEvents();
}

// Staggered Asymmetric Generation Engine
function renderStudioCatalog() {
    editorialCatalogGrid.innerHTML = '';

    const filteredInventory = ATELIER_ARCHIVE_REGISTRY.filter(item => {
        if (currentActiveCollectionFilter === 'all') return true;
        return item.collection === currentActiveCollectionFilter;
    });

    filteredInventory.forEach(item => {
        const structuralCard = document.createElement('div');
        structuralCard.className = 'editorial-portfolio-card';
        structuralCard.innerHTML = `
            <div class="visual-canvas-container" style="background-image: url('${item.imgUrl}')">
                <div class="canvas-action-overlay" data-add-id="${item.id}">
                    <span class="overlay-center-label">Acquire Structure</span>
                </div>
            </div>
            <div class="meta-architectural-details">
                <div class="meta-left">
                    <h4>${item.title}</h4>
                    <p>// Category: ${item.collection}</p>
                </div>
                <div class="meta-right-price">$${item.price.toFixed(2)}</div>
            </div>
        `;
        editorialCatalogGrid.appendChild(structuralCard);
    });
}

// Reactive Memory Synchronization Core
function syncBagStateEngine() {
    const totalCount = luxuryShoppingBag.reduce((sum, item) => sum + item.qty, 0);
    const subtotalValue = luxuryShoppingBag.reduce((sum, item) => sum + (item.price * item.qty), 0);

    bagGlobalCount.innerText = totalCount;
    bagPanelItemCount.innerText = totalCount;
    bagSubtotalDisplay.innerText = `$${subtotalValue.toFixed(2)}`;

    bagItemsListContainer.innerHTML = '';

    if (luxuryShoppingBag.length === 0) {
        cartLinkStylesIfEmpty();
        return;
    }

    luxuryShoppingBag.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.className = 'bag-item-architecture-row';
        itemRow.innerHTML = `
            <div class="bag-item-thumbnail" style="background-image: url('${item.imgUrl}')"></div>
            <div class="bag-item-core-info">
                <div>
                    <h4>${item.title}</h4>
                    <span class="price-tag">$${item.price.toFixed(2)} (x${item.qty})</span>
                </div>
                <button class="bag-removal-btn" data-remove-id="${item.id}">Release Asset</button>
            </div>
        `;
        bagItemsListContainer.appendChild(itemRow);
    });
}

function cartLinkStylesIfEmpty() {
    bagItemsListContainer.innerHTML = `<p style="color: var(--ink-muted); text-align: center; padding: 4rem 0; font-size: 0.8rem; font-style: italic;">No acquisitions pending transmission.</p>`;
}

// Micro-Interaction Events Framework
function bindStudioActionEvents() {
    // Elegant smooth scroll targeting breakdown panel
    scrollDiscoverBtn.addEventListener('click', () => {
        document.getElementById('discoverTarget').scrollIntoView({ behavior: 'smooth' });
    });

    // Drawer Open/Close Toggles
    bagPanelTrigger.addEventListener('click', () => bagFlyoutSidebar.classList.add('active'));
    bagCloseBtn.addEventListener('click', () => bagFlyoutSidebar.classList.remove('active'));
    
    bagFlyoutSidebar.addEventListener('click', (e) => {
        if (e.target === bagFlyoutSidebar) bagFlyoutSidebar.classList.remove('active');
    });

    // --- Authentication Open / Close Operations ---
    authPortalTrigger.addEventListener('click', () => authPortalModal.classList.add('active'));
    authCloseBtn.addEventListener('click', () => authPortalModal.classList.remove('active'));
    
    authPortalModal.addEventListener('click', (e) => {
        if (e.target === authPortalModal) authPortalModal.classList.remove('active');
    });

    // Form View Panel State Switching Actions
    switchToRegister.addEventListener('click', () => {
        loginFormState.classList.add('hidden');
        registerFormState.classList.remove('hidden');
    });

    switchToLogin.addEventListener('click', () => {
        registerFormState.classList.add('hidden');
        loginFormState.classList.remove('hidden');
    });

    // Intercept form submissions securely
    loginFormAction.addEventListener('submit', (e) => {
        e.preventDefault();
        authPortalTrigger.innerText = "Identity // Verified";
        authPortalModal.classList.remove('active');
    });

    registerFormAction.addEventListener('submit', (e) => {
        e.preventDefault();
        authPortalTrigger.innerText = "Identity // Registered";
        authPortalModal.classList.remove('active');
    });

    // Horizontal Filtering Logic
    architectureNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            architectureNavLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            currentActiveCollectionFilter = link.dataset.collection;
            renderStudioCatalog();
        });
    });

    // Interactive Item Capture Matrix
    editorialCatalogGrid.addEventListener('click', (e) => {
        const clickOverlay = e.target.closest('.canvas-action-overlay');
        if (!clickOverlay) return;

        const targetId = clickOverlay.dataset.addId;
        const matchedItem = ATELIER_ARCHIVE_REGISTRY.find(p => p.id === targetId);

        if (matchedItem) {
            const itemInstance = luxuryShoppingBag.find(i => i.id === targetId);
            if (itemInstance) {
                itemInstance.qty++;
            } else {
                luxuryShoppingBag.push({ ...matchedItem, qty: 1 });
            }
            
            syncBagStateEngine();
            bagFlyoutSidebar.classList.add('active');
        }
    });

    // Dynamic item release routing
    bagItemsListContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('bag-removal-btn')) {
            const idToRemove = e.target.dataset.removeId;
            luxuryShoppingBag = luxuryShoppingBag.filter(i => i.id !== idToRemove);
            syncBagStateEngine();
        }
    });
}

// Ignition
initializeStudioArchive();

