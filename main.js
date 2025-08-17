// بيانات القائمة
const menuData = {
    starters: [
        {
            id: 1,
            name: "سلطة ميراتا الخاصة",
            description: "خليط من الخضروات الطازجة مع قطع الدجاج المشوي وصلصة خاصة",
            price: "35 ر.س",
            image: "images/starters/salad.jpg"
        },
        {
            id: 2,
            name: "برياني الخضار",
            description: "أرز برياني مع خليط من الخضار الطازجة والبهارات الخاصة",
            price: "28 ر.س",
            image: "images/starters/veg-biryani.jpg"
        },
        {
            id: 3,
            name: "سبرنغ رول بالخضار",
            description: "رولات مقرمشة محشوة بالخضار والصلصة الخاصة",
            price: "30 ر.س",
            image: "images/starters/spring-roll.jpg"
        }
    ],
    "main-dishes": [
        {
            id: 4,
            name: "كبسة الدجاج",
            description: "أرز كبسة مع دجاج مشوي وخضار وبهارات مميزة",
            price: "45 ر.س",
            image: "images/main-dishes/kabsa.jpg"
        },
        {
            id: 5,
            name: "مندي لحم",
            description: "أرز مندي مع لحم ضأن طري ومطهو على الفحم",
            price: "55 ر.س",
            image: "images/main-dishes/mandi.jpg"
        }
    ],
    grills: [
        {
            id: 6,
            name: "مشويات ميراتا المميزة",
            description: "خليط من اللحوم المشوية مع الخضار والصلصة الخاصة",
            price: "65 ر.س",
            image: "images/grills/mix-grill.jpg"
        },
        {
            id: 7,
            name: "شيش طاووق",
            description: "قطع دجاج مشوية مع الفلفل والبصل والبهارات",
            price: "40 ر.س",
            image: "images/grills/chicken-kebab.jpg"
        }
    ],
    desserts: [
        {
            id: 8,
            name: "كنافة ميراتا",
            description: "كنافة بالقشطة والمكسرات مع عسل طبيعي",
            price: "25 ر.س",
            image: "images/desserts/kunafa.jpg"
        },
        {
            id: 9,
            name: "مهلبية بالفستق",
            description: "مهلبية كريمية مع فستق حلبي وفواكه مجففة",
            price: "20 ر.س",
            image: "images/desserts/muhalabia.jpg"
        }
    ],
    drinks: [
        {
            id: 10,
            name: "عصير فرش مانجو",
            description: "عصير مانجو طازج بدون إضافات",
            price: "15 ر.س",
            image: "images/drinks/mango.jpg"
        },
        {
            id: 11,
            name: "ليمون بالنعناع",
            description: "عصير ليمون طازج مع أوراق النعناع",
            price: "12 ر.س",
            image: "images/drinks/lemon-mint.jpg"
        }
    ]
};

// بيانات التقييمات
const reviews = [
    { name: "أحمد", rating: 5, comment: "الطعام كان لذيذ والخدمة ممتازة، أنصح بوجبة المشويات المميزة" },
    { name: "سارة", rating: 4, comment: "جيد ولكن الأسعار مرتفعة قليلاً، الكنافة كانت رائعة" },
    { name: "خالد", rating: 5, comment: "أفضل مطعم في المنطقة، جربت المندي وكان ممتازاً" }
];

document.addEventListener('DOMContentLoaded', function() {
    // إنشاء عناصر القائمة
    function createMenuItems(sectionId, items) {
        const section = document.getElementById(sectionId);
        if (!section) return;
        
        const itemsContainer = section.querySelector('.menu-items');
        itemsContainer.innerHTML = '';
        
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'menu-item fade-in';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <span class="item-price">${item.price}</span>
                </div>
            `;
            itemsContainer.appendChild(itemElement);
        });
    }

    // تحميل جميع عناصر القائمة
    for (const category in menuData) {
        createMenuItems(category, menuData[category]);
    }

    // إدارة القائمة المتنقلة
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    const header = document.querySelector('.main-header');
    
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
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    function filterItems(filter) {
        document.querySelectorAll('.menu-section').forEach(section => {
            if (filter === 'all' || section.id === filter) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    }

    // عرض الأصناف الأكثر طلباً
    function showPopularItems() {
        const popularItems = [
            { 
                ...menuData["main-dishes"][0], 
                badge: "الأكثر طلباً" 
            },
            { 
                ...menuData.starters[0],
                badge: "الأفضل تقييماً" 
            },
            { 
                ...menuData.desserts[0],
                badge: "الحلوى المميزة" 
            }
        ];
        
        const container = document.querySelector('.popular-items');
        container.innerHTML = '';
        
        popularItems.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'popular-item fade-in';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <span class="item-price">${item.price}</span>
                    <span class="popular-badge">${item.badge}</span>
                </div>
            `;
            container.appendChild(itemElement);
        });
    }

    // نظام التقييمات
    function displayReviews() {
        const container = document.querySelector('.reviews-container');
        container.innerHTML = '';
        
        reviews.forEach(review => {
            const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
            const reviewEl = document.createElement('div');
            reviewEl.className = 'review fade-in';
            reviewEl.innerHTML = `
                <h4>${review.name}</h4>
                <div class="stars">${stars}</div>
                <p>${review.comment}</p>
            `;
            container.appendChild(reviewEl);
        });
    }

    document.getElementById('add-review-btn').addEventListener('click', function() {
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
        
        reviews.unshift({ 
            name, 
            rating, 
            comment 
        });
        displayReviews();
    });

    // تحديث سنة حقوق النشر
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // تأثيرات التمرير للهيدر
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // تشغيل جميع المكونات
    showPopularItems();
    displayReviews();
});