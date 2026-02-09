// ============= DATABASE MANAGER =============
class DatabaseManager {
    constructor(dbName = 'bloxTrades', storeName = 'trades') {
        this.dbName = dbName;
        this.storeName = storeName;
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName, { keyPath: 'id', autoIncrement: true });
                }
            };
            request.onsuccess = (e) => {
                this.db = e.target.result;
                resolve();
            };
            request.onerror = (e) => reject(e.target.error);
        });
    }

    async addTrade(tradeData) {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(this.storeName, 'readwrite');
            const store = tx.objectStore(this.storeName);
            const request = store.add({ ...tradeData, timestamp: Date.now() });
            request.onsuccess = (e) => resolve(e.target.result);
            request.onerror = (e) => reject(e.target.error);
        });
    }

    async getAllTrades() {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(this.storeName, 'readonly');
            const store = tx.objectStore(this.storeName);
            const request = store.getAll();
            request.onsuccess = (e) => resolve(e.target.result);
            request.onerror = (e) => reject(e.target.error);
        });
    }

    async clearAllTrades() {
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction(this.storeName, 'readwrite');
            const store = tx.objectStore(this.storeName);
            const request = store.clear();
            request.onsuccess = () => resolve();
            request.onerror = (e) => reject(e.target.error);
        });
    }
}

// ============= FRUIT VALUES DATASET =============
// Updated from official Blox Fruits community pricing
const fruitData = {
    // MYTHICAL TIER
    "East Dragon": { value: 3200000000, type: "Mythical", zoan: 5000 },
    "West Dragon": { value: 3700000000, type: "Mythical", zoan: 5000 },
    "Control": { value: 140000000, type: "Mythical", zoan: 4000 },
    "Kitsune": { value: 560000000, type: "Mythical", zoan: 4000 },
    "Tiger": { value: 170000000, type: "Mythical", zoan: 3000 },
    "Yeti": { value: 150000000, type: "Mythical", zoan: 3000 },
    "Spirit": { value: 10000000, type: "Mythical", zoan: 2500 },
    "Gas": { value: 60000000, type: "Mythical", zoan: 2500 },
    "Venom": { value: 30000000, type: "Mythical", zoan: 2500 },
    "Shadow": { value: 6000000, type: "Mythical", zoan: 2400 },
    "Dough": { value: 30000000, type: "Mythical", zoan: 2400 },
    "Mammoth": { value: 9000000, type: "Mythical", zoan: 2400 },
    "T-Rex": { value: 20000000, type: "Mythical", zoan: 2400 },
    "Gravity": { value: 15000000, type: "Mythical", zoan: 2300 },
    
    // LEGENDARY TIER
    "Blizzard": { value: 6000000, type: "Legendary", zoan: 2300 },
    "Pain": { value: 10000000, type: "Legendary", zoan: 2200 },
    "Lightning": { value: 75000000, type: "Legendary", zoan: 2100 },
    "Portal": { value: 10000000, type: "Legendary", zoan: 2000 },
    "Phoenix": { value: 4000000, type: "Legendary", zoan: 2000 },
    "Sound": { value: 4500000, type: "Legendary", zoan: 1900 },
    "Spider": { value: 1500000, type: "Legendary", zoan: 1800 },
    "Creation": { value: 5000000, type: "Legendary", zoan: 1800 },
    "Love": { value: 1300000, type: "Legendary", zoan: 1700 },
    "Buddha": { value: 10000000, type: "Legendary", zoan: 1600 },
    "Quake": { value: 1000000, type: "Legendary", zoan: 1500 },
    
    // RARE TIER
    "Magma": { value: 1100000, type: "Rare", zoan: 1300 },
    "Ghost": { value: 800000, type: "Rare", zoan: 1300 },
    "Rubber": { value: 700000, type: "Rare", zoan: 1200 },
    "Light": { value: 800000, type: "Rare", zoan: 1100 },
    
    // UNCOMMON TIER
    "Diamond": { value: 1500000, type: "Uncommon", zoan: 1000 },
    "Eagle": { value: 800000, type: "Uncommon", zoan: 975 },
    "Dark": { value: 400000, type: "Uncommon", zoan: 950 },
    "Sand": { value: 420000, type: "Uncommon", zoan: 850 },
    "Ice": { value: 550000, type: "Uncommon", zoan: 750 },
    "Flame": { value: 250000, type: "Uncommon", zoan: 550 },
    
    // COMMON TIER
    "Spike": { value: 180000, type: "Common", zoan: 380 },
    "Smoke": { value: 100000, type: "Common", zoan: 250 },
    "Bomb": { value: 80000, type: "Common", zoan: 220 },
    "Spring": { value: 60000, type: "Common", zoan: 180 },
    "Blade": { value: 50000, type: "Common", zoan: 100 },
    "Spin": { value: 7500, type: "Common", zoan: 75 },
    "Rocket": { value: 5000, type: "Common", zoan: 50 }
};

// Helper to get fruit value
function getFruitValue(fruitName) {
    return fruitData[fruitName]?.value || 0;
}

// Helper to get fruit type
function getFruitType(fruitName) {
    return fruitData[fruitName]?.type || "Common";
}

// Function to get tier based on value
function getTier(value) {
    if (value >= 2500000) return 'Mythical';   // Mythical: 2.5M+
    if (value >= 1000000) return 'Legendary';  // Legendary: 1M-2.5M
    if (value >= 650000) return 'Rare';        // Rare: 650K-1M
    if (value >= 250000) return 'Uncommon';    // Uncommon: 250K-649K
    return 'Common';                            // Common: Below 250K
}

// ============= UI INITIALIZATION =============
document.addEventListener('DOMContentLoaded', async () => {
    const db = new DatabaseManager();
    await db.init();
    window.TradeDB = db;

    // DOM Elements
    const yourSearchInput = document.getElementById('yourSearch');
    const yourFruitSelect = document.getElementById('yourFruit');
    const yourQtyInput = document.getElementById('yourQty');
    const yourTotalDisplay = document.getElementById('yourTotal');

    const theirSearchInput = document.getElementById('theirSearch');
    const theirFruitSelect = document.getElementById('theirFruit');
    const theirQtyInput = document.getElementById('theirQty');
    const theirTotalDisplay = document.getElementById('theirTotal');

    const valueDiffDisplay = document.getElementById('valueDiff');
    const fairnessIndicator = document.getElementById('fairnessIndicator');
    const proposeBtn = document.getElementById('proposeBtn');
    const swapBtn = document.getElementById('swapBtn');

    const globalSearchInput = document.getElementById('globalSearch');
    const sortBySelect = document.getElementById('sortBy');
    const fruitTableBody = document.getElementById('fruitTableBody');
    const tradeList = document.getElementById('tradeList');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    const totalTradesDisplay = document.getElementById('totalTrades');
    const fairTradesDisplay = document.getElementById('fairTrades');
    const avgDiffDisplay = document.getElementById('avgDiff');

    // ============= POPULATE DROPDOWNS =============
    function populateSelects() {
        const fruits = Object.keys(fruitData).sort();
        
        [yourFruitSelect, theirFruitSelect].forEach(select => {
            select.innerHTML = '<option value="">-- Select Fruit --</option>';
            fruits.forEach(fruit => {
                const option = document.createElement('option');
                option.value = fruit;
                option.textContent = fruit;
                select.appendChild(option);
            });
        });
    }

    // ============= RENDER FRUIT TABLE =============
    function renderFruitTable(filteredFruits = null) {
        fruitTableBody.innerHTML = '';
        let fruits = Object.entries(fruitData);
        
        if (filteredFruits) {
            fruits = fruits.filter(([name]) => filteredFruits.includes(name));
        }

        const sortValue = sortBySelect.value;
        if (sortValue === 'price-high') {
            fruits.sort((a, b) => b[1].value - a[1].value);
        } else if (sortValue === 'price-low') {
            fruits.sort((a, b) => a[1].value - b[1].value);
        } else if (sortValue === 'name-az') {
            fruits.sort((a, b) => a[0].localeCompare(b[0]));
        }

        fruits.forEach((fruit, index) => {
            const tr = document.createElement('tr');
            const rankCell = document.createElement('td');
            const rankBadge = document.createElement('span');
            rankBadge.className = 'rank-badge';
            rankBadge.textContent = index + 1;
            rankCell.appendChild(rankBadge);

            const nameCell = document.createElement('td');
            nameCell.textContent = fruit[0];

            const valueCell = document.createElement('td');
            valueCell.textContent = fruit[1].value.toLocaleString();

            const tierCell = document.createElement('td');
            const tierBadge = document.createElement('span');
            const tier = fruit[1].type;
            tierBadge.className = `tier-badge tier-${tier}`;
            tierBadge.textContent = tier + ' Tier';
            tierCell.appendChild(tierBadge);

            tr.appendChild(rankCell);
            tr.appendChild(nameCell);
            tr.appendChild(valueCell);
            tr.appendChild(tierCell);
            fruitTableBody.appendChild(tr);
        });
    }

    // ============= CALCULATE VALUES =============
    function calculateValues() {
        const yourFruit = yourFruitSelect.value;
        const yourQty = parseInt(yourQtyInput.value) || 1;
        const theirFruit = theirFruitSelect.value;
        const theirQty = parseInt(theirQtyInput.value) || 1;

        const yourTotal = (getFruitValue(yourFruit) || 0) * yourQty;
        const theirTotal = (getFruitValue(theirFruit) || 0) * theirQty;
        const diff = yourTotal - theirTotal;

        yourTotalDisplay.textContent = yourTotal.toLocaleString();
        theirTotalDisplay.textContent = theirTotal.toLocaleString();
        valueDiffDisplay.textContent = Math.abs(diff).toLocaleString();

        updateFairnessIndicator(diff, Math.max(yourTotal, theirTotal));

        return { yourTotal, theirTotal, diff };
    }

    function updateFairnessIndicator(diff, maxValue) {
        fairnessIndicator.className = 'fairness-indicator';
        
        if (maxValue === 0) {
            fairnessIndicator.textContent = '—';
            fairnessIndicator.classList.add('neutral');
            return;
        }

        const percentDiff = Math.abs(diff) / maxValue;
        
        if (percentDiff <= 0.08) {
            fairnessIndicator.innerHTML = '<span class="indicator-text">✓ Fair Trade</span>';
            fairnessIndicator.classList.add('fair');
        } else if (diff > 0) {
            fairnessIndicator.innerHTML = '<span class="indicator-text">⚠ You\'re Overpaying</span>';
            fairnessIndicator.classList.add('unfair-you');
        } else {
            fairnessIndicator.innerHTML = '<span class="indicator-text">⚠ They\'re Underpaying</span>';
            fairnessIndicator.classList.add('unfair-them');
        }
    }

    // ============= SEARCH FUNCTIONALITY =============
    function filterFruitsBySearch(searchTerm) {
        return Object.keys(fruitData).filter(fruit =>
            fruit.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    yourSearchInput.addEventListener('input', (e) => {
        const filtered = filterFruitsBySearch(e.target.value);
        yourFruitSelect.innerHTML = '<option value="">-- Select Fruit --</option>';
        filtered.forEach(fruit => {
            const option = document.createElement('option');
            option.value = fruit;
            option.textContent = fruit;
            yourFruitSelect.appendChild(option);
        });
    });

    theirSearchInput.addEventListener('input', (e) => {
        const filtered = filterFruitsBySearch(e.target.value);
        theirFruitSelect.innerHTML = '<option value="">-- Select Fruit --</option>';
        filtered.forEach(fruit => {
            const option = document.createElement('option');
            option.value = fruit;
            option.textContent = fruit;
            theirFruitSelect.appendChild(option);
        });
    });

    globalSearchInput.addEventListener('input', (e) => {
        const filtered = filterFruitsBySearch(e.target.value);
        renderFruitTable(filtered);
    });

    sortBySelect.addEventListener('change', () => {
        const searchTerm = globalSearchInput.value;
        const filtered = searchTerm ? filterFruitsBySearch(searchTerm) : null;
        renderFruitTable(filtered);
    });

    // ============= TRADE HISTORY =============
    async function loadTradeHistory() {
        const trades = await db.getAllTrades();
        tradeList.innerHTML = '';

        if (trades.length === 0) {
            tradeList.innerHTML = '<li class="empty-state">No trades yet. Propose one to start!</li>';
            updateStats(trades);
            return;
        }

        trades.reverse().forEach(trade => {
            const li = document.createElement('li');
            li.className = 'trade-item';

            const leftDiv = document.createElement('div');
            leftDiv.className = 'trade-item-left';
            leftDiv.innerHTML = `<strong>${trade.yourQty}× ${trade.yourFruit}</strong><br><span style="color: #9fb6d9;">Value: ${trade.yourTotal.toLocaleString()}</span>`;

            const middleDiv = document.createElement('div');
            middleDiv.style.fontSize = '1.2rem';
            middleDiv.style.opacity = '0.5';
            middleDiv.textContent = '↔';

            const rightDiv = document.createElement('div');
            rightDiv.className = 'trade-item-right';
            rightDiv.innerHTML = `<strong>${trade.theirQty}× ${trade.theirFruit}</strong><br><span style="color: #9fb6d9;">Value: ${trade.theirTotal.toLocaleString()}</span>`;

            const diff = Math.abs(trade.yourTotal - trade.theirTotal);
            const maxVal = Math.max(trade.yourTotal, trade.theirTotal);
            const isFair = maxVal > 0 && diff <= Math.round(maxVal * 0.08);

            const statusDiv = document.createElement('div');
            statusDiv.className = `trade-item-status ${isFair ? 'fair' : 'unfair'}`;
            statusDiv.textContent = isFair ? 'Fair' : 'Unfair';

            li.appendChild(leftDiv);
            li.appendChild(middleDiv);
            li.appendChild(rightDiv);
            li.appendChild(statusDiv);
            tradeList.appendChild(li);
        });

        updateStats(trades);
    }

    function updateStats(trades) {
        totalTradesDisplay.textContent = trades.length;

        let fairCount = 0;
        let totalDiff = 0;

        trades.forEach(trade => {
            const diff = Math.abs(trade.yourTotal - trade.theirTotal);
            const maxVal = Math.max(trade.yourTotal, trade.theirTotal);
            if (maxVal > 0 && diff <= Math.round(maxVal * 0.08)) {
                fairCount++;
            }
            totalDiff += diff;
        });

        fairTradesDisplay.textContent = fairCount;
        const avgDiff = trades.length > 0 ? Math.round(totalDiff / trades.length) : 0;
        avgDiffDisplay.textContent = avgDiff.toLocaleString();
    }

    // ============= EVENT LISTENERS =============
    [yourFruitSelect, yourQtyInput, theirFruitSelect, theirQtyInput].forEach(el => {
        el.addEventListener('change', calculateValues);
        el.addEventListener('input', calculateValues);
    });

    proposeBtn.addEventListener('click', async () => {
        const yourFruit = yourFruitSelect.value;
        const yourQty = parseInt(yourQtyInput.value) || 1;
        const theirFruit = theirFruitSelect.value;
        const theirQty = parseInt(theirQtyInput.value) || 1;

        if (!yourFruit || !theirFruit) {
            alert('Please select both fruits');
            return;
        }

        const trade = {
            yourFruit,
            yourQty,
            yourTotal: (getFruitValue(yourFruit) || 0) * yourQty,
            theirFruit,
            theirQty,
            theirTotal: (getFruitValue(theirFruit) || 0) * theirQty
        };

        await db.addTrade(trade);
        loadTradeHistory();

        // Visual feedback
        proposeBtn.textContent = 'Trade Saved ✓';
        proposeBtn.style.background = 'linear-gradient(135deg, #00ff88, #00cc66)';
        setTimeout(() => {
            proposeBtn.textContent = 'Propose Trade';
            proposeBtn.style.background = '';
        }, 1500);
    });

    swapBtn.addEventListener('click', () => {
        const tempFruit = yourFruitSelect.value;
        const tempQty = yourQtyInput.value;

        yourFruitSelect.value = theirFruitSelect.value;
        yourQtyInput.value = theirQtyInput.value;
        theirFruitSelect.value = tempFruit;
        theirQtyInput.value = tempQty;

        calculateValues();
    });

    clearHistoryBtn.addEventListener('click', async () => {
        if (confirm('Are you sure you want to clear all trades?')) {
            await db.clearAllTrades();
            loadTradeHistory();
        }
    });

    // ============= RENDER FRUIT TYPES SECTION =============
    function renderFruitTypesSection() {
        const fruitTypesList = document.getElementById('fruitTypesList');
        fruitTypesList.innerHTML = '';

        Object.entries(fruitData).forEach(([name, data]) => {
            const card = document.createElement('div');
            card.className = `fruit-type-card ${data.type}`;
            
            card.innerHTML = `
                <div class="fruit-card-name">${name}</div>
                <div class="fruit-card-info">
                    <span class="fruit-card-type">${data.type}</span>
                    <span class="fruit-card-zoan">Zoan: ${data.zoan.toLocaleString()}</span>
                </div>
            `;
            
            fruitTypesList.appendChild(card);
        });
    }

    // ============= INITIALIZE =============
    populateSelects();
    renderFruitTable();
    calculateValues();
    loadTradeHistory();
    renderFruitTypesSection();
});

// ============= SCROLL REVEAL & INTERACTIVE EFFECTS =============
class ScrollRevealEffects {
    constructor() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = entry.target.dataset.animation || 'scrollRevealUp 0.8s ease-out forwards';
                    this.observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        this.setupScrollReveal();
        this.setupParallaxEffects();
    }

    setupScrollReveal() {
        // Observe all animated elements
        const elements = document.querySelectorAll(
            '.fruit-type-card, .stat-card, .trade-list li, .fruit-table tbody tr'
        );
        
        elements.forEach(el => {
            el.style.opacity = '0';
            this.observer.observe(el);
        });
    }

    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.fruit-type-card.Mythical');
        
        document.addEventListener('mousemove', (e) => {
            const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            const mouseY = (e.clientY / window.innerHeight) * 2 - 1;

            parallaxElements.forEach(el => {
                const depth = 10;
                const rotateX = mouseY * depth;
                const rotateY = -mouseX * depth;
                
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
        });

        // Reset on mouse leave
        document.addEventListener('mouseleave', () => {
            parallaxElements.forEach(el => {
                el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            });
        });
    }
}

// ============= INTERACTIVE CARD EFFECTS =============
class CardInteractions {
    constructor() {
        this.setupInteractiveCards();
        this.setupTableRowGlow();
        this.setupButtonEffects();
    }

    setupInteractiveCards() {
        const cards = document.querySelectorAll('.fruit-type-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                // Enhance neighboring cards' glow
                cards.forEach(c => {
                    if (c !== this) {
                        c.style.opacity = '0.5';
                        c.style.filter = 'blur(2px)';
                    }
                });
            });

            card.addEventListener('mouseleave', function() {
                cards.forEach(c => {
                    c.style.opacity = '1';
                    c.style.filter = 'blur(0)';
                });
            });
        });
    }

    setupTableRowGlow() {
        const rows = document.querySelectorAll('.fruit-table tbody tr');
        
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                // Glow effect on rank badge
                const badge = this.querySelector('.rank-badge');
                if (badge) {
                    badge.style.animation = 'pulseGlow 0.8s ease-in-out';
                }
            });

            row.addEventListener('mouseleave', function() {
                const badge = this.querySelector('.rank-badge');
                if (badge) {
                    badge.style.animation = 'none';
                }
            });
        });
    }

    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                // Ripple effect
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: rgba(255, 255, 255, 0.5);
                    border-radius: 50%;
                    left: ${x}px;
                    top: ${y}px;
                    pointer-events: none;
                    animation: rippleEffect 0.6s ease-out;
                `;
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });
    }
}

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes heroTextGlow {
        0%, 100% {
            text-shadow: 
                0 0 10px rgba(0, 212, 255, 0.5),
                0 0 20px rgba(168, 85, 247, 0.3);
        }
        50% {
            text-shadow: 
                0 0 20px rgba(0, 212, 255, 0.8),
                0 0 40px rgba(168, 85, 247, 0.6),
                0 0 60px rgba(255, 0, 110, 0.3);
        }
    }

    .hero h2 {
        animation: heroTextGlow 3s ease-in-out infinite;
    }
`;
document.head.appendChild(style);

// Initialize effects when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ScrollRevealEffects();
        new CardInteractions();
        new CursorEffects();
    });
} else {
    new ScrollRevealEffects();
    new CardInteractions();
    new CursorEffects();
}

// ============= ADVANCED CURSOR EFFECTS =============
class CursorEffects {
    constructor() {
        this.mouseX = 0;
        this.mouseY = 0;
        this.lastMouseX = 0;
        this.lastMouseY = 0;
        this.velocityX = 0;
        this.velocityY = 0;
        this.particles = [];
        this.isMoving = false;
        this.movementTimeout = null;
        
        this.init();
    }

    init() {
        // Hide default cursor
        document.body.style.cursor = 'none';
        
        // Create cursor elements
        this.createCursorElements();
        
        // Event listeners
        document.addEventListener('mousemove', (e) => this.onMouseMove(e), false);
        document.addEventListener('mousedown', (e) => this.onMouseDown(e), false);
        document.addEventListener('mouseup', (e) => this.onMouseUp(e), false);
        document.addEventListener('mouseenter', () => this.onMouseEnter(), false);
        document.addEventListener('mouseleave', () => this.onMouseLeave(), false);
        
        // Interactive hover effects
        this.setupInteractiveElements();
        
        // Animation loop
        this.animate();
    }

    createCursorElements() {
        // Main cursor dot
        this.cursor = document.createElement('div');
        this.cursor.id = 'cursor-dot';
        this.cursor.style.cssText = `
            position: fixed;
            width: 12px;
            height: 12px;
            background: radial-gradient(circle at 30% 30%, rgba(0, 255, 200, 0.8), #00d4ff);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 
                0 0 20px rgba(0, 212, 255, 0.8),
                0 0 40px rgba(0, 212, 255, 0.4),
                inset 0 0 10px rgba(255, 255, 255, 0.3);
            border: 2px solid rgba(0, 212, 255, 0.5);
            left: -10px;
            top: -10px;
            filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.6));
        `;
        document.body.appendChild(this.cursor);

        // Cursor glow ring
        this.ring = document.createElement('div');
        this.ring.id = 'cursor-ring';
        this.ring.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid rgba(168, 85, 247, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            left: -20px;
            top: -20px;
            box-shadow: 
                0 0 20px rgba(168, 85, 247, 0.3),
                inset 0 0 20px rgba(255, 0, 110, 0.1);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
        `;
        document.body.appendChild(this.ring);

        // Particle container
        this.particleContainer = document.createElement('div');
        this.particleContainer.id = 'cursor-particles';
        this.particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9997;
        `;
        document.body.appendChild(this.particleContainer);
    }

    onMouseMove(e) {
        this.lastMouseX = this.mouseX;
        this.lastMouseY = this.mouseY;
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        
        // Calculate velocity
        this.velocityX = this.mouseX - this.lastMouseX;
        this.velocityY = this.mouseY - this.lastMouseY;
        
        // Create particles
        this.createParticles();
        
        // Mark as moving
        this.isMoving = true;
        clearTimeout(this.movementTimeout);
        this.movementTimeout = setTimeout(() => {
            this.isMoving = false;
        }, 50);
    }

    onMouseDown(e) {
        this.createExplosionParticles();
        this.cursor.style.transform = 'scale(0.8)';
        this.ring.style.transform = 'scale(1.3)';
        this.ring.style.borderColor = 'rgba(0, 212, 255, 0.8)';
    }

    onMouseUp(e) {
        this.cursor.style.transform = 'scale(1)';
        this.ring.style.transform = 'scale(1)';
        this.ring.style.borderColor = 'rgba(168, 85, 247, 0.5)';
    }

    onMouseEnter() {
        this.cursor.style.opacity = '1';
        this.ring.style.opacity = '1';
    }

    onMouseLeave() {
        this.cursor.style.opacity = '0';
        this.ring.style.opacity = '0';
    }

    createParticles() {
        const particleCount = Math.random() > 0.5 ? 2 : 3;
        
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5);
            const velocity = 2 + Math.random() * 4;
            
            const particle = {
                x: this.mouseX,
                y: this.mouseY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                maxLife: 0.6 + Math.random() * 0.4,
                size: 2 + Math.random() * 4,
                hue: Math.random() > 0.5 ? 180 : 290,
                element: null
            };
            
            this.particles.push(particle);
        }
    }

    createExplosionParticles() {
        const particleCount = 15 + Math.floor(Math.random() * 10);
        
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
            const velocity = 4 + Math.random() * 8;
            
            const particle = {
                x: this.mouseX,
                y: this.mouseY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                maxLife: 0.8 + Math.random() * 0.6,
                size: 3 + Math.random() * 6,
                hue: Math.random() > 0.7 ? 180 : (Math.random() > 0.5 ? 0 : 290),
                element: null
            };
            
            this.particles.push(particle);
        }
    }

    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            
            p.life -= 1 / 60;
            p.vx *= 0.95;
            p.vy *= 0.95;
            p.vy += 0.15;
            
            p.x += p.vx;
            p.y += p.vy;
            
            if (p.life <= 0) {
                if (p.element) p.element.remove();
                this.particles.splice(i, 1);
                continue;
            }
            
            const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
            
            if (!p.element) {
                p.element = document.createElement('div');
                p.element.style.cssText = `
                    position: fixed;
                    pointer-events: none;
                    border-radius: 50%;
                `;
                this.particleContainer.appendChild(p.element);
            }
            
            p.element.style.left = p.x + 'px';
            p.element.style.top = p.y + 'px';
            p.element.style.width = p.size + 'px';
            p.element.style.height = p.size + 'px';
            p.element.style.background = `hsl(${p.hue}, 100%, 60%)`;
            p.element.style.opacity = alpha;
            p.element.style.boxShadow = `
                0 0 ${10 + p.size * 2}px hsl(${p.hue}, 100%, 50%),
                0 0 ${4 + p.size}px hsl(${p.hue}, 100%, 60%)
            `;
        }
    }

    animate() {
        // Update cursor position
        this.cursor.style.left = (this.mouseX - 6) + 'px';
        this.cursor.style.top = (this.mouseY - 6) + 'px';
        
        // Update ring with easing
        const ringX = this.cursor.offsetLeft + 6 - 20;
        const ringY = this.cursor.offsetTop + 6 - 20;
        this.ring.style.left = ringX + 'px';
        this.ring.style.top = ringY + 'px';
        
        // Pulse ring on movement
        if (this.isMoving) {
            const pulseScale = 0.8 + Math.sin(Date.now() / 100) * 0.4;
            this.ring.style.transform = `scale(${pulseScale})`;
        }
        
        // Update particles
        this.updateParticles();
        
        requestAnimationFrame(() => this.animate());
    }

    setupInteractiveElements() {
        // Buttons
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('mouseenter', () => this.onHoverButton(btn, true));
            btn.addEventListener('mouseleave', () => this.onHoverButton(btn, false));
        });

        // Inputs
        document.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('mouseenter', () => this.onHoverInput(input, true));
            input.addEventListener('mouseleave', () => this.onHoverInput(input, false));
        });

        // Tables
        document.querySelectorAll('table tbody tr').forEach(row => {
            row.addEventListener('mouseenter', () => this.onHoverRow(row, true));
            row.addEventListener('mouseleave', () => this.onHoverRow(row, false));
        });

        // Cards
        document.querySelectorAll('.fruit-type-card').forEach(card => {
            card.addEventListener('mouseenter', () => this.onHoverCard(card, true));
            card.addEventListener('mouseleave', () => this.onHoverCard(card, false));
        });
    }

    onHoverButton(btn, isEntering) {
        if (isEntering) {
            this.cursor.style.width = '20px';
            this.cursor.style.height = '20px';
            this.ring.style.width = '60px';
            this.ring.style.height = '60px';
            this.ring.style.borderColor = 'rgba(0, 212, 255, 0.8)';
            this.ring.style.boxShadow = `
                0 0 30px rgba(0, 212, 255, 0.5),
                inset 0 0 30px rgba(0, 212, 255, 0.2)
            `;
        } else {
            this.cursor.style.width = '12px';
            this.cursor.style.height = '12px';
            this.ring.style.width = '40px';
            this.ring.style.height = '40px';
            this.ring.style.borderColor = 'rgba(168, 85, 247, 0.5)';
            this.ring.style.boxShadow = `
                0 0 20px rgba(168, 85, 247, 0.3),
                inset 0 0 20px rgba(255, 0, 110, 0.1)
            `;
        }
    }

    onHoverInput(input, isEntering) {
        if (isEntering) {
            this.cursor.style.background = 'radial-gradient(circle at 30% 30%, rgba(0, 255, 136, 0.8), #00ff88)';
            this.cursor.style.boxShadow = `
                0 0 20px rgba(0, 255, 136, 0.8),
                0 0 40px rgba(0, 255, 136, 0.4),
                inset 0 0 10px rgba(255, 255, 255, 0.3)
            `;
            this.ring.style.borderColor = 'rgba(0, 255, 136, 0.6)';
        } else {
            this.cursor.style.background = 'radial-gradient(circle at 30% 30%, rgba(0, 255, 200, 0.8), #00d4ff)';
            this.cursor.style.boxShadow = `
                0 0 20px rgba(0, 212, 255, 0.8),
                0 0 40px rgba(0, 212, 255, 0.4),
                inset 0 0 10px rgba(255, 255, 255, 0.3)
            `;
            this.ring.style.borderColor = 'rgba(168, 85, 247, 0.5)';
        }
    }

    onHoverRow(row, isEntering) {
        if (isEntering) {
            this.cursor.style.width = '16px';
            this.cursor.style.height = '16px';
            this.ring.style.width = '50px';
            this.ring.style.height = '50px';
            this.ring.style.borderColor = 'rgba(255, 0, 110, 0.7)';
        } else {
            this.cursor.style.width = '12px';
            this.cursor.style.height = '12px';
            this.ring.style.width = '40px';
            this.ring.style.height = '40px';
            this.ring.style.borderColor = 'rgba(168, 85, 247, 0.5)';
        }
    }

    onHoverCard(card, isEntering) {
        if (isEntering) {
            this.cursor.style.background = 'radial-gradient(circle at 30% 30%, rgba(168, 85, 247, 0.9), #a855f7)';
            this.cursor.style.boxShadow = `
                0 0 25px rgba(168, 85, 247, 0.8),
                0 0 45px rgba(168, 85, 247, 0.4),
                inset 0 0 10px rgba(255, 255, 255, 0.3)
            `;
            this.ring.style.borderColor = 'rgba(168, 85, 247, 0.8)';
            this.ring.style.width = '55px';
            this.ring.style.height = '55px';
        } else {
            this.cursor.style.background = 'radial-gradient(circle at 30% 30%, rgba(0, 255, 200, 0.8), #00d4ff)';
            this.cursor.style.boxShadow = `
                0 0 20px rgba(0, 212, 255, 0.8),
                0 0 40px rgba(0, 212, 255, 0.4),
                inset 0 0 10px rgba(255, 255, 255, 0.3)
            `;
            this.ring.style.borderColor = 'rgba(168, 85, 247, 0.5)';
            this.ring.style.width = '40px';
            this.ring.style.height = '40px';
        }
    }
}

// Initialize cursor effects when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new CursorEffects();
    });
} else {
    new CursorEffects();
}
