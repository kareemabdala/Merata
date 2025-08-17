// بيانات القائمة المحسنة
const menuData = {
    starters: [
        {
            id: 1,
            name: "سلطة ميراتا الخاصة",
            description: "خليط من الخضروات الطازجة مع قطع الدجاج المشوي وصلصة خاصة من الطحينة والليمون",
            price: "35 ر.س",
            image: "images/1000034413.jpg",
            rating: 4.8,
            isVegetarian: false,
            isSpicy: false
        },
        {
            id: 2,
            name: "برياني الخضار",
            description: "أرز برياني عطر مع خليط من الخضار الطازجة والبهارات الهندية الخاصة",
            price: "28 ر.س",
            image: "images/1000034415.jpg",
            rating: 4.6,
            isVegetarian: true,
            isSpicy: true
        },
        {
            id: 3,
            name: "سبرنغ رول بالخضار",
            description: "رولات مقرمشة محشوة بالخضار الطازجة مع صلصة الحار الحلو",
            price: "30 ر.س",
            image: "images/1000034416.jpg",
            rating: 4.5,
            isVegetarian: true,
            isSpicy: false
        },
        {
            id: 4,
            name: "حمص بالطحينة",
            description: "حمص كريمي مع الطحينة وزيت الزيتون والصنوبر المحمص",
            price: "22 ر.س",
            image: "images/1000034417.jpg",
            rating: 4.7,
            isVegetarian: true,
            isSpicy: false
        }
    ],
    "main-dishes": [
        {
            id: 5,
            name: "كبسة الدجاج الملكية",
            description: "أرز كبسة عطر مع دجاج مشوي وخضار وبهارات مميزة على الطريقة التراثية",
            price: "45 ر.س",
            image: "images/1000034418.jpg",
            rating: 4.9,
            isVegetarian: false,
            isSpicy: true
        },
        {
            id: 6,
            name: "مندي لحم الخروف",
            description: "أرز مندي مع لحم خروف طري ومطهو على الفحم مع البهارات الخاصة",
            price: "55 ر.س",
            image: "images/1000034420.jpg",
            rating: 4.8,
            isVegetarian: false,
            isSpicy: false
        },
        {
            id: 7,
            name: "مجبوس السمك",
            description: "أرز مجبوس مع سمك طازج وخضار وبهارات الخليج الأصيلة",
            price: "48 ر.س",
            image: "images/1000034421.jpg",
            rating: 4.7,
            isVegetarian: false,
            isSpicy: true
        }
    ],
    grills: [
        {
            id: 8,
            name: "مشويات ميراتا المميزة",
            description: "خليط من اللحوم المشوية (لحم، دجاج، كفتة) مع الخضار والصلصة الخاصة",
            price: "65 ر.س",
            image: "images/1000034422.jpg",
            rating: 4.9,
            isVegetarian: false,
            isSpicy: false
        },
        {
            id: 9,
            name: "شيش طاووق",
            description: "قطع دجاج مشوية متبلة بالزبادي والبهارات مع الفلفل والبصل",
            price: "40 ر.س",
            image: "images/1000034423.jpg",
            rating: 4.6,
            isVegetarian: false,
            isSpicy: true
        },
        {
            id: 10,
            name: "كباب لحم مشوي",
            description: "كباب لحم طازج مشوي على الفحم مع البقدونس والطماطم",
            price: "42 ر.س",
            image: "images/1000034426.jpg",
            rating: 4.8,
            isVegetarian: false,
            isSpicy: false
        }
    ],
    desserts: [
        {
            id: 11,
            name: "كنافة ميراتا الخاصة",
            description: "كنافة بالقشطة والمكسرات مع عسل طبيعي وماء الورد",
            price: "25 ر.س",
            image: "images/1000034427.jpg",
            rating: 4.7,
            isVegetarian: true,
            isSpicy: false
        },
        {
            id: 12,
            name: "مهلبية بالفستق الحلبي",
            description: "مهلبية كريمية مع فستق حلبي وفواكه مجففة وماء الزهر",
            price: "20 ر.س",
            image: "images/1000035949.jpg",
            rating: 4.5,
            isVegetarian: true,
            isSpicy: false
        },
        {
            id: 13,
            name: "بقلاوة بالعسل",
            description: "بقلاوة مقرمشة بالمكسرات والعسل الطبيعي",
            price: "18 ر.س",
            image: "images/1000035954.jpg",
            rating: 4.6,
            isVegetarian: true,
            isSpicy: false
        }
    ],
    drinks: [
        {
            id: 14,
            name: "عصير برتقال طازج",
            description: "عصير برتقال طبيعي 100% بدون إضافات أو مواد حافظة",
            price: "15 ر.س",
            image: "images/1000034412.jpg",
            rating: 4.8,
            isVegetarian: true,
            isSpicy: false
        },
        {
            id: 15,
            name: "ليمون بالنعناع",
            description: "عصير ليمون طازج مع أوراق النعناع والثلج المجروش",
            price: "12 ر.س",
            image: "images/1000035955.jpg",
            rating: 4.7,
            isVegetarian: true,
            isSpicy: false
        },
        {
            id: 16,
            name: "شاي كرك ميراتا",
            description: "شاي كرك بالحليب والهيل والزنجبيل على الطريقة الهندية",
            price: "8 ر.س",
            image: "images/1000035959.jpg",
            rating: 4.9,
            isVegetarian: true,
            isSpicy: false
        }
    ]
};

// بيانات التقييمات المحسنة
const reviews = [
    { 
        name: "أحمد محمد", 
        rating: 5, 
        comment: "الطعام كان لذيذ والخدمة ممتازة، أنصح بوجبة المشويات المميزة والكبسة الملكية. الأجواء رائعة والموظفون محترمون جداً.",
        date: "2024-08-10"
    },
    { 
        name: "سارة أحمد", 
        rating: 4, 
        comment: "جودة الطعام ممتازة ولكن الأسعار مرتفعة قليلاً، الكنافة كانت رائعة والعصائر طازجة. المكان نظيف ومرتب.",
        date: "2024-08-08"
    },
    { 
        name: "خالد العتيبي", 
        rating: 5, 
        comment: "أفضل مطعم في المنطقة، جربت المندي وكان ممتازاً. الطعم أصيل والكمية مناسبة. سأكرر الزيارة بالتأكيد.",
        date: "2024-08-05"
    },
    { 
        name: "فاطمة الزهراني", 
        rating: 4, 
        comment: "تجربة جميلة، الطعام لذيذ والتقديم أنيق. أعجبتني السلطة الخاصة والحلويات الشرقية. التوصيل سريع.",
        date: "2024-08-03"
    }
];

// متغيرات عامة
let currentFilter = 'all';
let cart = [];
let isLoading = false;

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // إنشاء عناصر القائمة
    createAllMenuItems();
    
    // إعداد الأحداث
    setupEventListeners();
    
    // عرض الأصناف الأكثر طلباً
    showPopularItems();
    
    // عرض التقييمات
    displayReviews();
    
    // تحديث سنة حقوق النشر
    updateCopyright();
    
    // تفعيل تأثيرات الظهور
    setupScrollAnimations();
    
    // تحديث حالة الهيدر عند التمرير
    setupHeaderScroll();
}

// إنشاء عناصر القائمة
function createAllMenuItems() {
    for (const category in menuData) {
        createMenuItems(category, menuData[category]);
    }
}

function createMenuItems(sectionId, items) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    
    const itemsContainer = section.querySelector('.menu-items');
    itemsContainer.innerHTML = '';
    
    items.forEach(item => {
        const itemElement = createMenuItemElement(item);
        itemsContainer.appendChild(itemElement);
    });
}

function createMenuItemElement(item) {
    const itemElement = document.createElement('div');
    itemElement.className = 'menu-item fade-in';
    itemElement.setAttribute('data-item-id', item.id);
    
    // إنشاء شارات الطعام
    const badges = createItemBadges(item);
    
    // إنشاء النجوم
    const stars = createStarRating(item.rating);
    
    itemElement.innerHTML = `
        <div class="item-image-container">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            ${badges}
        </div>
        <div class="item-info">
            <h3>${item.name}</h3>
            <div class="item-rating">${stars} <span class="rating-number">(${item.rating})</span></div>
            <p>${item.description}</p>
            <div class="item-footer">
                <span class="item-price">${item.price}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> إضافة
                </button>
            </div>
        </div>
    `;
    
    return itemElement;
}

function createItemBadges(item) {
    let badges = '';
    if (item.isVegetarian) {
        badges += '<span class="item-badge vegetarian"><i class="fas fa-leaf"></i> نباتي</span>';
    }
    if (item.isSpicy) {
        badges += '<span class="item-badge spicy"><i class="fas fa-pepper-hot"></i> حار</span>';
    }
    return badges;
}

function createStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // إدارة القائمة المتنقلة
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    mobileMenuBtn.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        this.classList.toggle('active');
    });

    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', function() {
            mainNav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });

    // نظام التصفية
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            filterItems(filter);
            updateActiveFilter(this);
        });
    });

    // زر إضافة تقييم
    document.getElementById('add-review-btn').addEventListener('click', addReview);
    
    // البحث السريع (إضافة جديدة)
    setupQuickSearch();
}

function updateActiveFilter(activeBtn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    activeBtn.classList.add('active');
}

function filterItems(filter) {
    currentFilter = filter;
    document.querySelectorAll('.menu-section').forEach(section => {
        if (filter === 'all' || section.id === filter) {
            section.style.display = 'block';
            // إضافة تأثير الظهور
            setTimeout(() => {
                section.classList.add('visible');
            }, 100);
        } else {
            section.style.display = 'none';
            section.classList.remove('visible');
        }
    });
}

// عرض الأصناف الأكثر طلباً
function showPopularItems() {
    const popularItems = [
        { 
            ...menuData["main-dishes"][0], 
            badge: "الأكثر طلباً",
            badgeColor: "heritage"
        },
        { 
            ...menuData.starters[0],
            badge: "الأفضل تقييماً",
            badgeColor: "gold"
        },
        { 
            ...menuData.desserts[0],
            badge: "الحلوى المميزة",
            badgeColor: "green"
        }
    ];
    
    const container = document.querySelector('.popular-items');
    container.innerHTML = '';
    
    popularItems.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'popular-item fade-in floating';
        itemElement.style.animationDelay = `${index * 0.2}s`;
        
        const stars = createStarRating(item.rating);
        
        itemElement.innerHTML = `
            <div class="item-image-container">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="popular-badge ${item.badgeColor}">${item.badge}</span>
            </div>
            <div class="item-info">
                <h3>${item.name}</h3>
                <div class="item-rating">${stars} <span class="rating-number">(${item.rating})</span></div>
                <p>${item.description}</p>
                <div class="item-footer">
                    <span class="item-price">${item.price}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                        <i class="fas fa-plus"></i> إضافة
                    </button>
                </div>
            </div>
        `;
        container.appendChild(itemElement);
    });
}

// نظام التقييمات المحسن
function displayReviews() {
    const container = document.querySelector('.reviews-container');
    container.innerHTML = '';
    
    reviews.forEach((review, index) => {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        const reviewEl = document.createElement('div');
        reviewEl.className = 'review fade-in';
        reviewEl.style.animationDelay = `${index * 0.1}s`;
        
        reviewEl.innerHTML = `
            <div class="review-header">
                <h4>${review.name}</h4>
                <span class="review-date">${formatDate(review.date)}</span>
            </div>
            <div class="stars">${stars}</div>
            <p>${review.comment}</p>
        `;
        container.appendChild(reviewEl);
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function addReview() {
    const name = prompt("اسمك:");
    if (!name) return;
    
    let rating;
    while (true) {
        rating = prompt("التقييم (من 1 إلى 5):");
        if (rating === null) return;
        rating = parseInt(rating);
        if (rating >= 1 && rating <= 5) break;
        alert("الرجاء إدخال رقم بين 1 و 5");
    }
    
    const comment = prompt("تعليقك:");
    if (!comment) return;
    
    const newReview = { 
        name, 
        rating, 
        comment,
        date: new Date().toISOString().split('T')[0]
    };
    
    reviews.unshift(newReview);
    displayReviews();
    
    // إظهار رسالة شكر
    showNotification("شكراً لك على التقييم! تم إضافة تقييمك بنجاح.");
}

// نظام عربة التسوق (إضافة جديدة)
function addToCart(itemId) {
    const item = findItemById(itemId);
    if (!item) return;
    
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartUI();
    showNotification(`تم إضافة ${item.name} إلى السلة`);
}

function findItemById(id) {
    for (const category in menuData) {
        const item = menuData[category].find(item => item.id === id);
        if (item) return item;
    }
    return null;
}

function updateCartUI() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    // يمكن إضافة عداد السلة في الهيدر لاحقاً
}

// البحث السريع (إضافة جديدة)
function setupQuickSearch() {
    // يمكن إضافة حقل البحث في الهيدر لاحقاً
}

// تأثيرات التمرير
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// تحديث حالة الهيدر عند التمرير
function setupHeaderScroll() {
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// تحديث سنة حقوق النشر
function updateCopyright() {
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
}

// إظهار الإشعارات
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // إضافة أنماط الإشعار
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: 'var(--primary-gold)',
        color: 'var(--text-dark)',
        padding: '15px 20px',
        borderRadius: 'var(--radius-medium)',
        boxShadow: 'var(--shadow-medium)',
        zIndex: '9999',
        fontWeight: '600',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // إخفاء الإشعار
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// تحسين الأداء - تحميل الصور التدريجي
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// تصدير الوظائف للاستخدام العام
window.addToCart = addToCart;
window.filterItems = filterItems;



// ===== الميزات الاحترافية الجديدة =====

// نظام البحث المتقدم
function setupAdvancedSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    let searchTimeout;

    if (!searchInput) return;

    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length < 2) {
            hideSearchResults();
            return;
        }

        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    });

    searchInput.addEventListener('focus', function() {
        if (this.value.trim().length >= 2) {
            showSearchResults();
        }
    });

    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            hideSearchResults();
        }
    });

    function performSearch(query) {
        const results = [];
        const queryLower = query.toLowerCase();

        for (const category in menuData) {
            menuData[category].forEach(item => {
                if (item.name.toLowerCase().includes(queryLower) || 
                    item.description.toLowerCase().includes(queryLower)) {
                    results.push({...item, category});
                }
            });
        }

        displaySearchResults(results);
    }

    function displaySearchResults(results) {
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item">لا توجد نتائج مطابقة</div>';
        } else {
            searchResults.innerHTML = results.map(item => `
                <div class="search-result-item" onclick="scrollToItem(${item.id})">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="search-result-info">
                        <h4>${item.name}</h4>
                        <p>${item.price}</p>
                    </div>
                </div>
            `).join('');
        }
        showSearchResults();
    }

    function showSearchResults() {
        searchResults.style.display = 'block';
    }

    function hideSearchResults() {
        searchResults.style.display = 'none';
    }
}

function scrollToItem(itemId) {
    const itemElement = document.querySelector(`[data-item-id="${itemId}"]`);
    if (itemElement) {
        itemElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        itemElement.style.animation = 'pulse 2s ease-in-out';
        setTimeout(() => {
            itemElement.style.animation = '';
        }, 2000);
    }
    document.getElementById('searchResults').style.display = 'none';
}

// نظام عربة التسوق المتقدم
function setupAdvancedCart() {
    const cartToggle = document.getElementById('cartToggle');
    const cartContainer = document.getElementById('cartContainer');
    const cartClose = document.getElementById('cartClose');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (!cartToggle || !cartContainer) return;

    cartToggle.addEventListener('click', toggleCart);
    cartClose.addEventListener('click', closeCart);
    checkoutBtn.addEventListener('click', handleCheckout);

    // إغلاق السلة عند النقر خارجها
    document.addEventListener('click', function(e) {
        if (!cartContainer.contains(e.target) && !cartToggle.contains(e.target)) {
            closeCart();
        }
    });
}

function toggleCart() {
    const cartContainer = document.getElementById('cartContainer');
    cartContainer.classList.toggle('active');
}

function closeCart() {
    const cartContainer = document.getElementById('cartContainer');
    cartContainer.classList.remove('active');
}

function updateAdvancedCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <p>سلة الطلبات فارغة</p>
                <p>أضف بعض الأطباق الشهية!</p>
            </div>
        `;
        cartFooter.style.display = 'none';
        cartCount.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                </div>
            </div>
        `).join('');

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = calculateTotal();

        cartFooter.style.display = 'block';
        cartCount.style.display = 'flex';
        cartCount.textContent = totalItems;
        cartTotal.textContent = `${totalPrice} ر.س`;
    }
}

function increaseQuantity(itemId) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity += 1;
        updateAdvancedCartUI();
        showNotification('تم زيادة الكمية');
    }
}

function decreaseQuantity(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
            showNotification('تم تقليل الكمية');
        } else {
            cart.splice(itemIndex, 1);
            showNotification('تم حذف الطبق من السلة');
        }
        updateAdvancedCartUI();
    }
}

function calculateTotal() {
    return cart.reduce((total, item) => {
        const price = parseFloat(item.price.replace(' ر.س', ''));
        return total + (price * item.quantity);
    }, 0).toFixed(0);
}

function handleCheckout() {
    if (cart.length === 0) {
        showNotification('السلة فارغة! أضف بعض الأطباق أولاً');
        return;
    }

    const orderDetails = cart.map(item => 
        `${item.name} (${item.quantity}x)`
    ).join('\n');
    
    const total = calculateTotal();
    const message = `مرحباً، أود طلب:\n\n${orderDetails}\n\nالمجموع: ${total} ر.س`;
    
    const whatsappUrl = `https://wa.me/966501234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    showNotification('تم توجيهك للواتساب لإتمام الطلب');
}

// تحديث دالة addToCart لاستخدام النظام المتقدم
function addToCart(itemId) {
    const item = findItemById(itemId);
    if (!item) return;
    
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateAdvancedCartUI();
    showNotification(`تم إضافة ${item.name} إلى السلة`);
}

// نظام الحجز المتقدم
function setupReservationSystem() {
    const reservationForm = document.getElementById('reservationForm');
    if (!reservationForm) return;

    // تعيين الحد الأدنى للتاريخ (اليوم)
    const dateInput = document.getElementById('reservationDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    reservationForm.addEventListener('submit', handleReservation);
}

function handleReservation(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const reservation = {
        name: formData.get('customerName'),
        phone: formData.get('customerPhone'),
        date: formData.get('reservationDate'),
        time: formData.get('reservationTime'),
        guests: formData.get('guestCount'),
        email: formData.get('customerEmail'),
        requests: formData.get('specialRequests')
    };

    // التحقق من صحة البيانات
    if (!validateReservation(reservation)) {
        return;
    }

    // إرسال الحجز عبر الواتساب
    const message = formatReservationMessage(reservation);
    const whatsappUrl = `https://wa.me/966501234567?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    
    // إعادة تعيين النموذج
    e.target.reset();
    
    showNotification('تم إرسال طلب الحجز! سنتواصل معك قريباً');
}

function validateReservation(reservation) {
    if (!reservation.name.trim()) {
        showNotification('الرجاء إدخال الاسم');
        return false;
    }
    
    if (!reservation.phone.trim()) {
        showNotification('الرجاء إدخال رقم الهاتف');
        return false;
    }
    
    if (!reservation.date) {
        showNotification('الرجاء اختيار تاريخ الحجز');
        return false;
    }
    
    if (!reservation.time) {
        showNotification('الرجاء اختيار وقت الحجز');
        return false;
    }
    
    if (!reservation.guests) {
        showNotification('الرجاء اختيار عدد الأشخاص');
        return false;
    }

    return true;
}

function formatReservationMessage(reservation) {
    const date = new Date(reservation.date).toLocaleDateString('ar-SA');
    
    let message = `طلب حجز جديد:\n\n`;
    message += `الاسم: ${reservation.name}\n`;
    message += `الهاتف: ${reservation.phone}\n`;
    message += `التاريخ: ${date}\n`;
    message += `الوقت: ${reservation.time}\n`;
    message += `عدد الأشخاص: ${reservation.guests}\n`;
    
    if (reservation.email) {
        message += `البريد الإلكتروني: ${reservation.email}\n`;
    }
    
    if (reservation.requests) {
        message += `طلبات خاصة: ${reservation.requests}\n`;
    }
    
    return message;
}

// معرض الصور التفاعلي
function setupGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryModal = document.getElementById('galleryModal');
    const galleryModalImage = document.getElementById('galleryModalImage');
    const galleryModalClose = document.getElementById('galleryModalClose');

    if (!galleryGrid) return;

    // إنشاء معرض الصور من الصور المتاحة
    const galleryImages = [
        { src: 'images/1000034412.jpg', alt: 'عصير برتقال طازج' },
        { src: 'images/1000034413.jpg', alt: 'سلطة ميراتا الخاصة' },
        { src: 'images/1000034415.jpg', alt: 'برياني الخضار' },
        { src: 'images/1000034416.jpg', alt: 'سبرنغ رول بالخضار' },
        { src: 'images/1000034417.jpg', alt: 'حمص بالطحينة' },
        { src: 'images/1000034418.jpg', alt: 'كبسة الدجاج الملكية' },
        { src: 'images/1000034420.jpg', alt: 'سمك أبولو مقلي' },
        { src: 'images/1000034421.jpg', alt: 'مجبوس السمك' },
        { src: 'images/1000034422.jpg', alt: 'مشويات ميراتا المميزة' },
        { src: 'images/1000034423.jpg', alt: 'شيش طاووق' },
        { src: 'images/1000034426.jpg', alt: 'كباب لحم مشوي' },
        { src: 'images/1000034427.jpg', alt: 'كنافة ميراتا الخاصة' },
        { src: 'images/1000035949.jpg', alt: 'مهلبية بالفستق الحلبي' },
        { src: 'images/1000035954.jpg', alt: 'بقلاوة بالعسل' },
        { src: 'images/1000035955.jpg', alt: 'ليمون بالنعناع' },
        { src: 'images/1000035959.jpg', alt: 'شاي كرك ميراتا' }
    ];

    galleryGrid.innerHTML = galleryImages.map((image, index) => `
        <div class="gallery-item" onclick="openGalleryModal('${image.src}', '${image.alt}')">
            <img src="${image.src}" alt="${image.alt}" loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        </div>
    `).join('');

    // إعداد المودال
    galleryModalClose.addEventListener('click', closeGalleryModal);
    galleryModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeGalleryModal();
        }
    });

    // إغلاق المودال بمفتاح Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && galleryModal.classList.contains('active')) {
            closeGalleryModal();
        }
    });
}

function openGalleryModal(src, alt) {
    const galleryModal = document.getElementById('galleryModal');
    const galleryModalImage = document.getElementById('galleryModalImage');
    
    galleryModalImage.src = src;
    galleryModalImage.alt = alt;
    galleryModal.classList.add('active');
    
    // منع التمرير في الخلفية
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    const galleryModal = document.getElementById('galleryModal');
    galleryModal.classList.remove('active');
    
    // إعادة تفعيل التمرير
    document.body.style.overflow = '';
}

// خريطة الموقع التفاعلية
function setupInteractiveMap() {
    const mapContainer = document.querySelector('.map-container');
    if (!mapContainer) return;

    mapContainer.addEventListener('click', function() {
        const googleMapsUrl = 'https://maps.google.com/?q=شارع+الملك+فهد+حي+الملز+الرياض';
        window.open(googleMapsUrl, '_blank');
    });

    mapContainer.style.cursor = 'pointer';
}

// تحسين تأثيرات التحميل
function setupAdvancedAnimations() {
    // تأثير الكتابة للعناوين
    const titles = document.querySelectorAll('.hero-section h1, .section-header h2');
    titles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '3px solid var(--primary-gold)';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                title.style.borderRight = 'none';
            }
        };
        
        // بدء التأثير عند ظهور العنصر
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(typeWriter, 500);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(title);
    });

    // تأثير العد للأرقام
    const numbers = document.querySelectorAll('.rating-number');
    numbers.forEach(number => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumber(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(number);
    });
}

function animateNumber(element) {
    const finalNumber = parseFloat(element.textContent.match(/[\d.]+/)[0]);
    let currentNumber = 0;
    const increment = finalNumber / 50;
    
    const timer = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= finalNumber) {
            currentNumber = finalNumber;
            clearInterval(timer);
        }
        element.textContent = `(${currentNumber.toFixed(1)})`;
    }, 30);
}

// تحديث دالة التهيئة الرئيسية
function initializeApp() {
    // الوظائف الأساسية
    createAllMenuItems();
    setupEventListeners();
    showPopularItems();
    displayReviews();
    updateCopyright();
    setupScrollAnimations();
    setupHeaderScroll();
    
    // الميزات الاحترافية الجديدة
    setupAdvancedSearch();
    setupAdvancedCart();
    setupReservationSystem();
    setupGallery();
    setupInteractiveMap();
    setupAdvancedAnimations();
    
    // تحديث واجهة السلة
    updateAdvancedCartUI();
}

// تصدير الوظائف الجديدة
window.scrollToItem = scrollToItem;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.openGalleryModal = openGalleryModal;
window.closeGalleryModal = closeGalleryModal;

