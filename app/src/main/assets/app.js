/* ═══════════════════════════════════════════════════════════════
   AI-Savdo Agent — Web Version Logic
   Complete offline-first inventory & sales assistant
   ═══════════════════════════════════════════════════════════════ */

// ── i18n Translations ─────────────────────────────────────────

const TRANSLATIONS = {
    uz: {
        subtitle: "Qurilish do'kon yordamchisi",
        scanner: "SKANER",
        speak: "GAPIRING",
        listening: "🎤 Gapiring...",
        inputPlaceholder: "Masalan: 5 ta bolta sotildi",
        inputHint: 'Yoki qo\'lda yozing: "5 ta bolta sotildi", "10 ta kalit keldi"',
        report: "HISOBOT",
        warehouse: "OMBOR",
        invoice: "FAKTURA",
        settings: "Sozlamalar",
        language: "Til",
        langDesc: "Interfeys tilini o'zgartiring",
        theme: "Mavzu",
        themeDesc: "Qorong'u yoki yorug' rejim",
        dark: "Qorong'u",
        light: "Yorug'",
        aiScanner: "📷 AI Skaner",
        modelLoading: "AI model yuklanmoqda...",
        modelLoadingSub: "Birinchi marta biroz vaqt oladi",
        scanHint: "🧠 AI model yuklanmoqda...",
        dashboardTitle: "📊 Hisobot",
        kirimLabel: "📥 Kirim (sotilgan)",
        chiqimLabel: "📤 Chiqim (olingan)",
        profitLabel: "💰 Sof foyda (bugun)",
        chartsTab: "📈 Grafiklar",
        soldTab: "📥 Sotilganlar",
        purchasedTab: "📤 Olinganlar",
        allTab: "📋 Hammasi",
        dailyIncome: "Kunlik daromad (oxirgi 7 kun)",
        topSold: "Ko'p sotilgan mahsulotlar",
        soldGoods: "📥 Sotilgan tovarlar",
        totalSold: "Jami sotilgan:",
        purchasedGoods: "📤 Olingan (kirim) tovarlar",
        totalPurchased: "Jami olingan:",
        allOps: "📋 Barcha amallar",
        warehouseTitle: "📦 Ombor",
        newProduct: "➕ Yangi mahsulot",
        nameUz: "Nomi (o'zbekcha) *",
        nameEn: "Nomi (inglizcha)",
        category: "Kategoriya",
        price: "Narxi (so'm) *",
        quantity: "Soni *",
        unit: "Birlik",
        lowStock: "Kam zaxira chegarasi",
        aliases: "Alternativ nomlar (vergul bilan)",
        cancel: "❌ Bekor",
        save: "✅ Saqlash",
        delTitle: "⚠️ O'chirish",
        delMsg: "Bu mahsulotni o'chirishni xohlaysizmi?",
        delBtn: "🗑️ O'chirish",
        fakturaTitle: "📄 Faktura",
        camera: "Kamera",
        cameraDesc: "Jonli skanerlash",
        gallery: "Galereya",
        galleryDesc: "Rasmdan tanlash",
        cameraScanTitle: "📷 Fakturani skanerlang",
        cameraHint: "📄 Fakturani ramkaga joylashtiring",
        foundProducts: "📋 Topilgan mahsulotlar",
        allKirim: "✅ Hammasi kirim",
        scanProcessing: "📸 Rasm qayta ishlanmoqda...",
        kirim: "Kirim",
        chiqim: "Chiqim",
        mxikLabel: "MXIK kod 🔍",
        mxikPlaceholder: "Kod yoki nom kiriting...",
        productName: "Mahsulot nomi",
        qtyLabel: "Miqdor *",
        unitLabel: "Birlik",
        priceLabel: "Narx (so'm) *",
        kontragent: "Kontragent (yetkazib beruvchi / xaridor)",
        note: "Izoh",
        processBtn: "✅ Fakturani qayta ishlash",
        invoiceHistory: "📋 Fakturalar tarixi",
        mxikDb: "📋 MXIK Kodlar Bazasi",
        newMxik: "➕ Yangi MXIK kod",
        existingCodes: "Mavjud kodlar",
        addBtn: "➕ Qo'shish",
        noInvoices: "Hali faktura yo'q"
    },
    ru: {
        subtitle: "Помощник строительного магазина",
        scanner: "СКАНЕР",
        speak: "ГОВОРИТЕ",
        listening: "🎤 Говорите...",
        inputPlaceholder: "Например: 5 молотков продано",
        inputHint: 'Или напишите: "5 молотков продано", "10 ключей пришло"',
        report: "ОТЧЁТ",
        warehouse: "СКЛАД",
        invoice: "ФАКТУРА",
        settings: "Настройки",
        language: "Язык",
        langDesc: "Изменить язык интерфейса",
        theme: "Тема",
        themeDesc: "Тёмный или светлый режим",
        dark: "Тёмная",
        light: "Светлая",
        aiScanner: "📷 AI Сканер",
        modelLoading: "Загрузка AI модели...",
        modelLoadingSub: "Первый раз занимает время",
        scanHint: "🧠 Загрузка AI модели...",
        dashboardTitle: "📊 Отчёт",
        kirimLabel: "📥 Приход (продано)",
        chiqimLabel: "📤 Расход (куплено)",
        profitLabel: "💰 Чистая прибыль (сегодня)",
        chartsTab: "📈 Графики",
        soldTab: "📥 Продажи",
        purchasedTab: "📤 Покупки",
        allTab: "📋 Все",
        dailyIncome: "Дневной доход (за 7 дней)",
        topSold: "Самые продаваемые товары",
        soldGoods: "📥 Проданные товары",
        totalSold: "Итого продано:",
        purchasedGoods: "📤 Купленные товары",
        totalPurchased: "Итого куплено:",
        allOps: "📋 Все операции",
        warehouseTitle: "📦 Склад",
        newProduct: "➕ Новый товар",
        nameUz: "Название (узб.) *",
        nameEn: "Название (англ.)",
        category: "Категория",
        price: "Цена (сум) *",
        quantity: "Кол-во *",
        unit: "Единица",
        lowStock: "Мин. запас",
        aliases: "Альтернативные названия (через запятую)",
        cancel: "❌ Отмена",
        save: "✅ Сохранить",
        delTitle: "⚠️ Удаление",
        delMsg: "Вы хотите удалить этот товар?",
        delBtn: "🗑️ Удалить",
        fakturaTitle: "📄 Фактура",
        camera: "Камера",
        cameraDesc: "Живое сканирование",
        gallery: "Галерея",
        galleryDesc: "Выбрать из фото",
        cameraScanTitle: "📷 Сканируйте фактуру",
        cameraHint: "📄 Поместите фактуру в рамку",
        foundProducts: "📋 Найденные товары",
        allKirim: "✅ Все в приход",
        scanProcessing: "📸 Обработка изображения...",
        kirim: "Приход",
        chiqim: "Расход",
        mxikLabel: "МХИК код 🔍",
        mxikPlaceholder: "Введите код или название...",
        productName: "Название товара",
        qtyLabel: "Кол-во *",
        unitLabel: "Единица",
        priceLabel: "Цена (сум) *",
        kontragent: "Контрагент (поставщик / покупатель)",
        note: "Примечание",
        processBtn: "✅ Обработать фактуру",
        invoiceHistory: "📋 История фактур",
        mxikDb: "📋 База МХИК кодов",
        newMxik: "➕ Новый МХИК код",
        existingCodes: "Существующие коды",
        addBtn: "➕ Добавить",
        noInvoices: "Фактур пока нет"
    }
};

let currentLang = localStorage.getItem('aisavdo_lang') || 'uz';
let currentTheme = localStorage.getItem('aisavdo_theme') || 'dark';

function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.uz[key] || key;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) {
            el.textContent = TRANSLATIONS[currentLang][key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) {
            el.placeholder = TRANSLATIONS[currentLang][key];
        }
    });
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('aisavdo_lang', lang);

    // Update toggle buttons
    document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    applyTranslations();
}

function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('aisavdo_theme', theme);
    document.body.setAttribute('data-theme', theme);

    // Update toggle buttons
    document.querySelectorAll('.theme-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-theme') === theme);
    });
}

function openSettings() {
    document.getElementById('settingsModal').classList.remove('hidden');
}

function closeSettings() {
    document.getElementById('settingsModal').classList.add('hidden');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    setTheme(currentTheme);
    setLanguage(currentLang);
    checkSubscription();
});

// ── Subscription & Admin System ───────────────────────────────────

const SUBSCRIPTION_PRICE = 20000; // so'm per month
const TRIAL_DAYS = 4;
const ADMIN_PIN_KEY = 'aisavdo_admin_pin';
const SUB_KEY = 'aisavdo_subscription';
const TRIAL_KEY = 'aisavdo_trial_start';
const DEVICE_ID_KEY = 'aisavdo_device_id';

function getDeviceId() {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
        id = 'DEV-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
        localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
}

function getTrialStart() {
    let ts = localStorage.getItem(TRIAL_KEY);
    if (!ts) {
        ts = Date.now().toString();
        localStorage.setItem(TRIAL_KEY, ts);
    }
    return parseInt(ts);
}

function getSubscription() {
    const raw = localStorage.getItem(SUB_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
}

function saveSubscription(sub) {
    localStorage.setItem(SUB_KEY, JSON.stringify(sub));
}

function isSubscriptionActive() {
    const sub = getSubscription();
    if (sub && sub.active && sub.expiresAt) {
        return Date.now() < sub.expiresAt;
    }
    return false;
}

function isTrialActive() {
    const start = getTrialStart();
    const elapsed = Date.now() - start;
    const trialMs = TRIAL_DAYS * 24 * 60 * 60 * 1000;
    return elapsed < trialMs;
}

function getTrialDaysLeft() {
    const start = getTrialStart();
    const elapsed = Date.now() - start;
    const trialMs = TRIAL_DAYS * 24 * 60 * 60 * 1000;
    const left = trialMs - elapsed;
    return Math.max(0, Math.ceil(left / (24 * 60 * 60 * 1000)));
}

function getSubDaysLeft() {
    const sub = getSubscription();
    if (!sub || !sub.expiresAt) return 0;
    const left = sub.expiresAt - Date.now();
    return Math.max(0, Math.ceil(left / (24 * 60 * 60 * 1000)));
}

function checkSubscription() {
    const deviceId = getDeviceId();

    if (isSubscriptionActive()) {
        hidePaywall();
        return;
    }

    if (isTrialActive()) {
        hidePaywall();
        showTrialBanner();
        return;
    }

    // Trial expired and no subscription — show paywall
    showPaywall();
}

function showTrialBanner() {
    let banner = document.getElementById('trialBanner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'trialBanner';
        banner.className = 'trial-banner';
        document.body.appendChild(banner);
    }
    const daysLeft = getTrialDaysLeft();
    const lang = currentLang;
    banner.innerHTML = lang === 'ru'
        ? `⏱️ Пробный период: осталось <strong>${daysLeft}</strong> дн.`
        : `⏱️ Sinov muddati: <strong>${daysLeft}</strong> kun qoldi`;
    banner.classList.remove('hidden');
}

function showPaywall() {
    let pw = document.getElementById('paywallOverlay');
    if (pw) { pw.classList.remove('hidden'); return; }

    const lang = currentLang;
    const isRu = lang === 'ru';

    pw = document.createElement('div');
    pw.id = 'paywallOverlay';
    pw.className = 'paywall-overlay';
    pw.innerHTML = `
        <div class="paywall-card">
            <div class="paywall-icon">🔒</div>
            <h2 class="paywall-title">${isRu ? 'Подписка истекла' : 'Obuna muddati tugadi'}</h2>
            <p class="paywall-desc">${isRu
                ? 'Пробный период закончился. Оформите подписку для продолжения работы.'
                : 'Sinov muddati tugadi. Davom etish uchun obunani faollashtiring.'}</p>

            <div class="paywall-price">
                <span class="paywall-amount">${SUBSCRIPTION_PRICE.toLocaleString()} so'm</span>
                <span class="paywall-period">/ ${isRu ? 'месяц' : 'oy'}</span>
            </div>

            <div class="paywall-features">
                <div class="paywall-feature">✅ ${isRu ? 'Голосовое управление' : 'Ovozli boshqarish'}</div>
                <div class="paywall-feature">✅ ${isRu ? 'AI Сканер' : 'AI Skaner'}</div>
                <div class="paywall-feature">✅ ${isRu ? 'Сканер фактур (OCR)' : 'Faktura skaneri (OCR)'}</div>
                <div class="paywall-feature">✅ ${isRu ? 'Отчёты и графики' : 'Hisobotlar va grafiklar'}</div>
                <div class="paywall-feature">✅ ${isRu ? 'Безлимитный склад' : 'Cheksiz ombor'}</div>
            </div>

            <div class="paywall-contact">
                <p>${isRu ? 'Для активации свяжитесь с администратором:' : 'Faollashtirish uchun admin bilan bog\'laning:'}</p>
                <a href="tel:+998901234567" class="paywall-phone">📞 +998 90 123 45 67</a>
            </div>

            <div class="paywall-device-id">
                <span>${isRu ? 'Ваш ID:' : 'Sizning ID:'}</span>
                <strong>${getDeviceId()}</strong>
            </div>

            <button class="paywall-admin-btn" onclick="showAdminLogin()">
                🔐 ${isRu ? 'Вход для администратора' : 'Admin kirish'}
            </button>
        </div>
    `;
    document.body.appendChild(pw);
}

function hidePaywall() {
    const pw = document.getElementById('paywallOverlay');
    if (pw) pw.classList.add('hidden');
}

// ── Admin System ──────────────────────────────────────────────

function getAdminPin() {
    return localStorage.getItem(ADMIN_PIN_KEY) || '2024';
}

function setAdminPin(pin) {
    localStorage.setItem(ADMIN_PIN_KEY, pin);
}

function showAdminLogin() {
    const isRu = currentLang === 'ru';
    const pin = prompt(isRu ? 'Введите PIN администратора:' : 'Admin PIN kiriting:');
    if (!pin) return;

    if (pin === getAdminPin()) {
        openAdminPanel();
    } else {
        alert(isRu ? '❌ Неверный PIN!' : '❌ PIN noto\'g\'ri!');
    }
}

function openAdminPanel() {
    let panel = document.getElementById('adminPanelModal');
    if (panel) { panel.classList.remove('hidden'); updateAdminPanel(); return; }

    panel = document.createElement('div');
    panel.id = 'adminPanelModal';
    panel.className = 'modal-overlay';
    panel.innerHTML = `
        <div class="modal admin-panel-modal">
            <div class="modal-header">
                <h3>👑 Admin Panel</h3>
                <button class="back-btn" onclick="closeAdminPanel()">✕</button>
            </div>
            <div class="modal-body" id="adminPanelBody"></div>
        </div>
    `;
    document.body.appendChild(panel);
    updateAdminPanel();
}

function closeAdminPanel() {
    const p = document.getElementById('adminPanelModal');
    if (p) p.classList.add('hidden');
}

function updateAdminPanel() {
    const body = document.getElementById('adminPanelBody');
    if (!body) return;

    const sub = getSubscription();
    const isActive = isSubscriptionActive();
    const isTrial = isTrialActive();
    const deviceId = getDeviceId();
    const trialLeft = getTrialDaysLeft();
    const subLeft = getSubDaysLeft();

    let statusHTML = '';
    if (isActive) {
        statusHTML = `<span class="admin-status active">✅ Faol — ${subLeft} kun qoldi</span>`;
    } else if (isTrial) {
        statusHTML = `<span class="admin-status trial">⏱️ Sinov — ${trialLeft} kun qoldi</span>`;
    } else {
        statusHTML = `<span class="admin-status expired">❌ Muddati tugagan</span>`;
    }

    const expiryDate = sub && sub.expiresAt
        ? new Date(sub.expiresAt).toLocaleDateString('uz-UZ')
        : '—';

    body.innerHTML = `
        <div class="admin-section">
            <div class="admin-info-row">
                <span class="admin-label">📱 Device ID:</span>
                <strong class="admin-value">${deviceId}</strong>
            </div>
            <div class="admin-info-row">
                <span class="admin-label">📌 Status:</span>
                ${statusHTML}
            </div>
            <div class="admin-info-row">
                <span class="admin-label">📅 Tugash sanasi:</span>
                <strong class="admin-value">${expiryDate}</strong>
            </div>
            <div class="admin-info-row">
                <span class="admin-label">💰 Narxi:</span>
                <strong class="admin-value">${SUBSCRIPTION_PRICE.toLocaleString()} so'm/oy</strong>
            </div>
        </div>

        <div class="admin-section">
            <h4>🔓 Obunani faollashtirish</h4>
            <div class="admin-activate-btns">
                <button class="admin-act-btn" onclick="activateSubscription(1)">1 oy</button>
                <button class="admin-act-btn" onclick="activateSubscription(3)">3 oy</button>
                <button class="admin-act-btn" onclick="activateSubscription(6)">6 oy</button>
                <button class="admin-act-btn" onclick="activateSubscription(12)">12 oy</button>
            </div>
        </div>

        <div class="admin-section">
            <h4>⚙️ Boshqarish</h4>
            <button class="admin-action-btn danger" onclick="deactivateSubscription()">🚫 Obunani o'chirish</button>
            <button class="admin-action-btn" onclick="resetTrial()">🔄 Sinov muddatini qaytarish</button>
            <button class="admin-action-btn" onclick="changeAdminPin()">🔑 PIN o'zgartirish</button>
        </div>
    `;
}

function activateSubscription(months) {
    const now = Date.now();
    const sub = getSubscription();
    // If already active, extend from current expiry
    const startFrom = (sub && sub.active && sub.expiresAt > now) ? sub.expiresAt : now;
    const expiresAt = startFrom + (months * 30 * 24 * 60 * 60 * 1000);

    saveSubscription({
        active: true,
        activatedAt: now,
        expiresAt: expiresAt,
        months: months,
        deviceId: getDeviceId()
    });

    hidePaywall();
    updateAdminPanel();

    const banner = document.getElementById('trialBanner');
    if (banner) banner.classList.add('hidden');

    alert(`✅ Obuna ${months} oyga faollashtirildi!\n\nTugash sanasi: ${new Date(expiresAt).toLocaleDateString('uz-UZ')}`);
}

function deactivateSubscription() {
    if (!confirm('Obunani o\'chirishni xohlaysizmi?')) return;
    saveSubscription({ active: false, expiresAt: 0, deviceId: getDeviceId() });
    updateAdminPanel();
    checkSubscription();
}

function resetTrial() {
    if (!confirm('Sinov muddatini qaytarishni xohlaysizmi? (4 kun)')) return;
    localStorage.setItem(TRIAL_KEY, Date.now().toString());
    updateAdminPanel();
    checkSubscription();
}

function changeAdminPin() {
    const newPin = prompt('Yangi PIN kiriting (4-6 raqam):', '');
    if (!newPin || newPin.length < 4) {
        alert('PIN kamida 4 ta raqam bo\'lishi kerak!');
        return;
    }
    setAdminPin(newPin);
    alert('✅ PIN o\'zgartirildi!');
}

// ── Product Database (localStorage-backed) ────────────────────

const PRODUCT_ICONS = {
    "bolg'a": "🔨", "ombir": "🔧", "kalit": "🔩", "otvertka": "🪛",
    "arra": "🪚", "ruletka": "📏", "drel": "🔌", "bolgarka": "⚙️",
    "mix": "📌", "vint": "🔩", "bolt": "⚙️", "sement": "🧱", "bo'yoq": "🎨"
};

const DEFAULT_PRODUCTS = [
    { id: 1, name: "Hammer", nameUz: "bolg'a", aliases: "bolta,bolga,boltcha,molotok", category: "Qo'l asboblari", stockCount: 25, price: 45000, lowStockThreshold: 5 },
    { id: 2, name: "Pliers", nameUz: "ombir", aliases: "ombur,passatij,ploskogubets", category: "Qo'l asboblari", stockCount: 30, price: 35000, lowStockThreshold: 5 },
    { id: 3, name: "Wrench", nameUz: "kalit", aliases: "kluch,gayka kalit,rozhkoviy", category: "Qo'l asboblari", stockCount: 20, price: 55000, lowStockThreshold: 5 },
    { id: 4, name: "Screwdriver", nameUz: "otvertka", aliases: "burovchi,krestovaya", category: "Qo'l asboblari", stockCount: 40, price: 25000, lowStockThreshold: 8 },
    { id: 5, name: "Saw", nameUz: "arra", aliases: "nojovka,pila,hacksaw", category: "Qo'l asboblari", stockCount: 15, price: 75000, lowStockThreshold: 3 },
    { id: 6, name: "Tape Measure", nameUz: "ruletka", aliases: "o'lchagich,metr,santimetr", category: "Qo'l asboblari", stockCount: 35, price: 20000, lowStockThreshold: 5 },
    { id: 7, name: "Drill", nameUz: "drel", aliases: "burg'ulash,shurupovert,perforator", category: "Elektr asboblari", stockCount: 10, price: 350000, lowStockThreshold: 3 },
    { id: 8, name: "Angle Grinder", nameUz: "bolgarka", aliases: "ushm,kesish mashinasi", category: "Elektr asboblari", stockCount: 8, price: 280000, lowStockThreshold: 2 },
    { id: 9, name: "Nails (1kg)", nameUz: "mix", aliases: "mixlar,gvozd,gvozdlar", category: "Mahkamlagichlar", stockCount: 100, price: 15000, lowStockThreshold: 20 },
    { id: 10, name: "Screws (1kg)", nameUz: "vint", aliases: "shurup,vintlar,samorez", category: "Mahkamlagichlar", stockCount: 80, price: 25000, lowStockThreshold: 15 },
    { id: 11, name: "Bolts (1kg)", nameUz: "bolt", aliases: "boltlar,gayka,bolt-gayka", category: "Mahkamlagichlar", stockCount: 60, price: 30000, lowStockThreshold: 10 },
    { id: 12, name: "Cement (50kg)", nameUz: "sement", aliases: "tsement,cement", category: "Qurilish materiallari", stockCount: 50, price: 65000, lowStockThreshold: 10 },
    { id: 13, name: "Paint (10L)", nameUz: "bo'yoq", aliases: "kraska,boyoq", category: "Qurilish materiallari", stockCount: 20, price: 120000, lowStockThreshold: 5 }
];

function loadProducts() {
    let products = JSON.parse(localStorage.getItem('aisavdo_products') || 'null');
    if (!products) {
        products = DEFAULT_PRODUCTS;
        saveProducts(products);
    }
    return products;
}

function saveProducts(products) {
    localStorage.setItem('aisavdo_products', JSON.stringify(products));
}

function loadTransactions() {
    let txs = JSON.parse(localStorage.getItem('aisavdo_transactions') || 'null');
    if (!txs) {
        txs = [];
        saveTransactions(txs);
    }
    return txs;
}

function saveTransactions(txs) {
    localStorage.setItem('aisavdo_transactions', JSON.stringify(txs));
}

// One-time cleanup: remove old fake sample data
(function cleanOldData() {
    if (!localStorage.getItem('aisavdo_cleaned_v2')) {
        localStorage.removeItem('aisavdo_transactions');
        localStorage.setItem('aisavdo_cleaned_v2', 'true');
    }
})();

// ── MXIK Database (localStorage-backed) ───────────────────────

const DEFAULT_MXIK_CODES = [
    { code: "06912001001000000", name: "Sement (M-400)", nameEn: "Cement M-400", category: "Qurilish materiallari", unit: "kg", icon: "🧱", defaultPrice: 65000 },
    { code: "06912001002000000", name: "Sement (M-500)", nameEn: "Cement M-500", category: "Qurilish materiallari", unit: "kg", icon: "🧱", defaultPrice: 75000 },
    { code: "06912002001000000", name: "G'isht (qizil)", nameEn: "Red Brick", category: "Qurilish materiallari", unit: "ta", icon: "🧱", defaultPrice: 1200 },
    { code: "06912002002000000", name: "G'isht (oq)", nameEn: "White Brick", category: "Qurilish materiallari", unit: "ta", icon: "🧱", defaultPrice: 1500 },
    { code: "06912003001000000", name: "Qum", nameEn: "Sand", category: "Qurilish materiallari", unit: "tonna", icon: "⛰️", defaultPrice: 180000 },
    { code: "06912004001000000", name: "Shag'al", nameEn: "Gravel", category: "Qurilish materiallari", unit: "tonna", icon: "⛰️", defaultPrice: 250000 },
    { code: "06112001001000000", name: "Armatura (d=10)", nameEn: "Rebar d=10", category: "Metall buyumlar", unit: "metr", icon: "🔩", defaultPrice: 8500 },
    { code: "06112001002000000", name: "Armatura (d=12)", nameEn: "Rebar d=12", category: "Metall buyumlar", unit: "metr", icon: "🔩", defaultPrice: 12000 },
    { code: "06114001001000000", name: "Metall truba", nameEn: "Metal Pipe", category: "Metall buyumlar", unit: "metr", icon: "🔧", defaultPrice: 45000 },
    { code: "06114002001000000", name: "Profil truba", nameEn: "Profile Pipe", category: "Metall buyumlar", unit: "metr", icon: "🔧", defaultPrice: 35000 },
    { code: "06911001001000000", name: "Bo'yoq (oq)", nameEn: "White Paint", category: "Qurilish materiallari", unit: "litr", icon: "🎨", defaultPrice: 45000 },
    { code: "06911001002000000", name: "Bo'yoq (rangli)", nameEn: "Color Paint", category: "Qurilish materiallari", unit: "litr", icon: "🎨", defaultPrice: 55000 },
    { code: "06812001001000000", name: "Yog'och taxta", nameEn: "Wood Plank", category: "Qurilish materiallari", unit: "metr", icon: "🪵", defaultPrice: 35000 },
    { code: "06812002001000000", name: "Fanera", nameEn: "Plywood", category: "Qurilish materiallari", unit: "ta", icon: "🪵", defaultPrice: 120000 },
    { code: "06916001001000000", name: "Shifer", nameEn: "Slate Roof Sheet", category: "Qurilish materiallari", unit: "ta", icon: "🏠", defaultPrice: 55000 },
    { code: "06915001001000000", name: "Keramik plitka", nameEn: "Ceramic Tile", category: "Qurilish materiallari", unit: "ta", icon: "🔲", defaultPrice: 28000 },
    { code: "06915002001000000", name: "Granit plitka", nameEn: "Granite Tile", category: "Qurilish materiallari", unit: "ta", icon: "🔲", defaultPrice: 65000 },
    { code: "06913001001000000", name: "Gips karton", nameEn: "Gypsum Board", category: "Qurilish materiallari", unit: "ta", icon: "📐", defaultPrice: 85000 },
    { code: "06917001001000000", name: "Penoplast", nameEn: "Foam Board", category: "Qurilish materiallari", unit: "ta", icon: "📦", defaultPrice: 32000 },
    { code: "06918001001000000", name: "Suv truba (PVC)", nameEn: "PVC Water Pipe", category: "Qurilish materiallari", unit: "metr", icon: "🔧", defaultPrice: 15000 },
];

function loadMxikCodes() {
    let codes = JSON.parse(localStorage.getItem('aisavdo_mxik') || 'null');
    if (!codes) {
        codes = DEFAULT_MXIK_CODES;
        saveMxikCodes(codes);
    }
    return codes;
}

function saveMxikCodes(codes) {
    localStorage.setItem('aisavdo_mxik', JSON.stringify(codes));
}

function searchMxikCode(query) {
    const codes = loadMxikCodes();
    const q = query.trim().toLowerCase();
    if (!q) return codes.slice(0, 10);
    return codes.filter(c =>
        c.code.includes(q) ||
        c.name.toLowerCase().includes(q) ||
        (c.nameEn && c.nameEn.toLowerCase().includes(q))
    );
}

function findMxikByCode(code) {
    const codes = loadMxikCodes();
    return codes.find(c => c.code === code) || null;
}

// ── Invoice (Faktura) Storage ─────────────────────────────────

function loadInvoices() {
    let inv = JSON.parse(localStorage.getItem('aisavdo_invoices') || 'null');
    if (!inv) {
        inv = [];
        saveInvoices(inv);
    }
    return inv;
}

function saveInvoices(inv) {
    localStorage.setItem('aisavdo_invoices', JSON.stringify(inv));
}

/**
 * Process an invoice: auto-match MXIK code to product,
 * create/update product, create transaction, update stock.
 */
function processInvoice(invoiceData) {
    const { type, mxikCode, productName, quantity, price, unit, kontragent, note } = invoiceData;
    const products = loadProducts();
    const txs = loadTransactions();
    const invoices = loadInvoices();

    // Find or create product
    let product = null;
    const mxikInfo = findMxikByCode(mxikCode);

    // Try to find existing product by MXIK code
    product = products.find(p => p.mxikCode === mxikCode);

    // Try to find by name if no MXIK match
    if (!product && productName) {
        product = products.find(p =>
            p.nameUz.toLowerCase() === productName.toLowerCase() ||
            p.name.toLowerCase() === productName.toLowerCase()
        );
    }

    if (!product) {
        // Auto-create new product
        const maxId = products.reduce((max, p) => Math.max(max, p.id), 0);
        product = {
            id: maxId + 1,
            name: mxikInfo ? mxikInfo.nameEn : productName,
            nameUz: productName || (mxikInfo ? mxikInfo.name : 'Noma\'lum'),
            aliases: '',
            category: mxikInfo ? mxikInfo.category : 'Qurilish materiallari',
            stockCount: 0,
            price: price,
            lowStockThreshold: 5,
            unit: unit || (mxikInfo ? mxikInfo.unit : 'ta'),
            mxikCode: mxikCode
        };
        products.push(product);
    } else {
        // Update MXIK code if not set
        if (!product.mxikCode && mxikCode) {
            product.mxikCode = mxikCode;
        }
        // Update price
        if (price) product.price = price;
    }

    // Update stock
    if (type === 'IN') {
        product.stockCount += quantity;
    } else {
        if (product.stockCount < quantity) {
            return { error: `Yetarli zaxira yo'q! "${product.nameUz}" uchun faqat ${product.stockCount} ${product.unit || 'ta'} mavjud.` };
        }
        product.stockCount -= quantity;
    }

    saveProducts(products);

    // Create transaction
    const totalPrice = quantity * price;
    txs.unshift({
        id: txs.length + 1,
        productId: product.id,
        productName: product.nameUz,
        type: type,
        quantity: quantity,
        totalPrice,
        timestamp: Date.now(),
        source: "FAKTURA"
    });
    saveTransactions(txs);

    // Save invoice record
    const invoice = {
        id: invoices.length + 1,
        type: type,
        mxikCode: mxikCode,
        productName: product.nameUz,
        quantity: quantity,
        unit: unit || product.unit || 'ta',
        price: price,
        totalPrice: totalPrice,
        kontragent: kontragent || '',
        note: note || '',
        timestamp: Date.now()
    };
    invoices.unshift(invoice);
    saveInvoices(invoices);

    // Rebuild aliases for voice parser
    rebuildAliases();

    const actionText = type === 'IN' ? 'kirim qilindi' : 'chiqim qilindi';
    let msg = `✅ Faktura muvaffaqiyatli qayta ishlandi!\n`;
    msg += `📄 ${product.nameUz} — ${quantity} ${invoice.unit} ${actionText}\n`;
    msg += `💰 Summa: ${formatPrice(totalPrice)} so'm\n`;
    msg += `📦 Yangi qoldiq: ${product.stockCount} ${product.unit || 'ta'}`;
    if (product.stockCount <= product.lowStockThreshold) {
        msg += `\n⚠️ Diqqat! Zaxira kam — faqat ${product.stockCount} ${product.unit || 'ta'} qoldi!`;
    }

    return { success: true, message: msg, invoice };
}

// ── Faktura Screen ────────────────────────────────────────────

let mxikSearchTimeout = null;
let selectedMxik = null;

function renderInvoiceScreen() {
    renderInvoiceList();
    // Clear form
    selectedMxik = null;
    const mxikInput = document.getElementById('invMxikCode');
    if (mxikInput) mxikInput.value = '';
    const nameInput = document.getElementById('invProductName');
    if (nameInput) nameInput.value = '';
    const qtyInput = document.getElementById('invQuantity');
    if (qtyInput) qtyInput.value = '';
    const priceInput = document.getElementById('invPrice');
    if (priceInput) priceInput.value = '';
    const kontragentInput = document.getElementById('invKontragent');
    if (kontragentInput) kontragentInput.value = '';
    const noteInput = document.getElementById('invNote');
    if (noteInput) noteInput.value = '';
    // Set default type
    setInvoiceType('IN');
}

function setInvoiceType(type) {
    document.querySelectorAll('.inv-type-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
    });
    document.getElementById('invType').value = type;
}

function onMxikSearch(query) {
    clearTimeout(mxikSearchTimeout);
    mxikSearchTimeout = setTimeout(() => {
        const results = searchMxikCode(query);
        renderMxikDropdown(results);
    }, 150);
}

function renderMxikDropdown(results) {
    const dropdown = document.getElementById('mxikDropdown');
    if (!results.length) {
        dropdown.classList.add('hidden');
        return;
    }
    dropdown.classList.remove('hidden');
    dropdown.innerHTML = results.slice(0, 8).map(m => `
        <div class="mxik-option" onclick="selectMxikCode('${m.code}')">
            <span class="mxik-option-icon">${m.icon}</span>
            <div class="mxik-option-info">
                <div class="mxik-option-name">${m.name}</div>
                <div class="mxik-option-code">${m.code}</div>
            </div>
            <span class="mxik-option-unit">${m.unit}</span>
        </div>
    `).join('');
}

function selectMxikCode(code) {
    const mxik = findMxikByCode(code);
    if (!mxik) return;
    selectedMxik = mxik;

    document.getElementById('invMxikCode').value = mxik.code;
    document.getElementById('invProductName').value = mxik.name;
    document.getElementById('invPrice').value = mxik.defaultPrice || '';
    document.getElementById('invUnit').value = mxik.unit;
    document.getElementById('mxikDropdown').classList.add('hidden');

    // Highlight matched info
    const matchInfo = document.getElementById('mxikMatchInfo');
    matchInfo.classList.remove('hidden');
    matchInfo.innerHTML = `<span class="match-icon">${mxik.icon}</span> ${mxik.name} <span class="match-cat">${mxik.category}</span>`;
}

function hideMxikDropdown() {
    setTimeout(() => {
        document.getElementById('mxikDropdown').classList.add('hidden');
    }, 200);
}

function submitInvoice() {
    const type = document.getElementById('invType').value;
    const mxikCode = document.getElementById('invMxikCode').value.trim();
    const productName = document.getElementById('invProductName').value.trim();
    const quantity = parseFloat(document.getElementById('invQuantity').value);
    const price = parseFloat(document.getElementById('invPrice').value);
    const unit = document.getElementById('invUnit').value;
    const kontragent = document.getElementById('invKontragent').value.trim();
    const note = document.getElementById('invNote').value.trim();

    // Validation
    if (!mxikCode) {
        showInvoiceResult('MXIK kodni kiriting!', true);
        return;
    }
    if (!productName) {
        showInvoiceResult('Mahsulot nomini kiriting!', true);
        return;
    }
    if (isNaN(quantity) || quantity <= 0) {
        showInvoiceResult('Miqdorni kiriting!', true);
        return;
    }
    if (isNaN(price) || price <= 0) {
        showInvoiceResult('Narxni kiriting!', true);
        return;
    }

    const result = processInvoice({ type, mxikCode, productName, quantity, price, unit, kontragent, note });

    if (result.error) {
        showInvoiceResult(result.error, true);
    } else {
        showInvoiceResult(result.message, false);
        renderInvoiceList();
        // Clear form
        document.getElementById('invMxikCode').value = '';
        document.getElementById('invProductName').value = '';
        document.getElementById('invQuantity').value = '';
        document.getElementById('invPrice').value = '';
        document.getElementById('invKontragent').value = '';
        document.getElementById('invNote').value = '';
        document.getElementById('mxikMatchInfo').classList.add('hidden');
        selectedMxik = null;
    }
}

function showInvoiceResult(msg, isError) {
    const card = document.getElementById('invoiceResultCard');
    const text = document.getElementById('invoiceResultText');
    card.classList.remove('hidden', 'success', 'error');
    card.classList.add(isError ? 'error' : 'success');
    text.textContent = msg;

    setTimeout(() => {
        card.classList.add('hidden');
    }, 6000);
}

function renderInvoiceList() {
    const invoices = loadInvoices();
    const div = document.getElementById('invoiceList');
    if (!div) return;

    if (!invoices.length) {
        div.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px;">Hali faktura yo\'q</p>';
        return;
    }

    const stats = { inCount: 0, outCount: 0, inSum: 0, outSum: 0 };
    invoices.forEach(inv => {
        if (inv.type === 'IN') { stats.inCount++; stats.inSum += inv.totalPrice; }
        else { stats.outCount++; stats.outSum += inv.totalPrice; }
    });

    let html = `<div class="inv-stats-row">
        <div class="inv-stat-card in">
            <span class="inv-stat-label">📥 Kirim</span>
            <span class="inv-stat-value">${stats.inCount} ta</span>
            <span class="inv-stat-sum">${formatPrice(stats.inSum)} so'm</span>
        </div>
        <div class="inv-stat-card out">
            <span class="inv-stat-label">📤 Chiqim</span>
            <span class="inv-stat-value">${stats.outCount} ta</span>
            <span class="inv-stat-sum">${formatPrice(stats.outSum)} so'm</span>
        </div>
    </div>`;

    html += invoices.slice(0, 50).map(inv => {
        const d = new Date(inv.timestamp);
        const time = `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
        const isIn = inv.type === 'IN';
        const mxik = findMxikByCode(inv.mxikCode);
        const icon = mxik ? mxik.icon : '📦';
        return `<div class="invoice-item ${isIn ? 'invoice-in' : 'invoice-out'}">
            <div class="invoice-item-left">
                <span class="invoice-icon">${icon}</span>
                <div class="invoice-item-info">
                    <div class="invoice-item-name">${inv.productName}</div>
                    <div class="invoice-item-meta">
                        <span class="invoice-mxik-badge">${inv.mxikCode.substring(0, 8)}...</span>
                        ${inv.kontragent ? `<span class="invoice-kontragent">👤 ${inv.kontragent}</span>` : ''}
                    </div>
                </div>
            </div>
            <div class="invoice-item-right">
                <div class="invoice-item-qty ${isIn ? 'qty-in' : 'qty-out'}">${isIn ? '+' : '-'}${inv.quantity} ${inv.unit}</div>
                <div class="invoice-item-price">${formatPrice(inv.totalPrice)} so'm</div>
                <div class="invoice-item-time">${time}</div>
            </div>
        </div>`;
    }).join('');

    div.innerHTML = html;
}

// ── MXIK Management Modal ─────────────────────────────────────

function openMxikModal() {
    const modal = document.getElementById('mxikModal');
    modal.classList.remove('hidden');
    renderMxikList();
}

function closeMxikModal() {
    document.getElementById('mxikModal').classList.add('hidden');
}

function renderMxikList() {
    const codes = loadMxikCodes();
    const div = document.getElementById('mxikListContent');
    div.innerHTML = codes.map(m => `
        <div class="mxik-list-item">
            <span class="mxik-list-icon">${m.icon}</span>
            <div class="mxik-list-info">
                <div class="mxik-list-name">${m.name}</div>
                <div class="mxik-list-code">${m.code}</div>
            </div>
            <span class="mxik-list-unit">${m.unit}</span>
            <button class="inv-del-btn" onclick="deleteMxikCode('${m.code}')" title="O'chirish">🗑️</button>
        </div>
    `).join('');
}

function addNewMxikCode() {
    const code = document.getElementById('newMxikCode').value.trim();
    const name = document.getElementById('newMxikName').value.trim();
    const unit = document.getElementById('newMxikUnit').value;
    const price = parseFloat(document.getElementById('newMxikPrice').value) || 0;

    if (!code || !name) {
        alert('MXIK kod va nomni kiriting!');
        return;
    }

    const codes = loadMxikCodes();
    if (codes.find(c => c.code === code)) {
        alert('Bu MXIK kod allaqachon mavjud!');
        return;
    }

    codes.push({
        code, name, nameEn: name, category: 'Qurilish materiallari',
        unit, icon: '📦', defaultPrice: price
    });
    saveMxikCodes(codes);
    renderMxikList();

    document.getElementById('newMxikCode').value = '';
    document.getElementById('newMxikName').value = '';
    document.getElementById('newMxikPrice').value = '';
}

function deleteMxikCode(code) {
    const codes = loadMxikCodes();
    const filtered = codes.filter(c => c.code !== code);
    saveMxikCodes(filtered);
    renderMxikList();
}

// ── Faktura OCR Scanner ───────────────────────────────────────

let scannedItems = [];
let fakturaStream = null;

function startCameraScan() {
    const modal = document.getElementById('cameraPreviewModal');
    const video = document.getElementById('fakturaVideo');
    modal.classList.remove('hidden');

    navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
    }).then(stream => {
        fakturaStream = stream;
        video.srcObject = stream;
    }).catch(err => {
        console.error('Camera error:', err);
        closeCameraPreview();
        showInvoiceResult('📷 Kamera ishga tushmadi: ' + err.message + '\nGalereyadan rasm tanlang.', true);
    });
}

function closeCameraPreview() {
    const modal = document.getElementById('cameraPreviewModal');
    modal.classList.add('hidden');
    if (fakturaStream) {
        fakturaStream.getTracks().forEach(t => t.stop());
        fakturaStream = null;
    }
    const video = document.getElementById('fakturaVideo');
    video.srcObject = null;
}

async function captureAndScan() {
    const video = document.getElementById('fakturaVideo');
    const canvas = document.getElementById('fakturaCanvas');

    if (!video.videoWidth) {
        showInvoiceResult('📷 Kamera tayyor emas, biroz kuting.', true);
        return;
    }

    // Flash effect
    const flash = document.getElementById('cameraFlash');
    flash.classList.remove('hidden');
    setTimeout(() => flash.classList.add('hidden'), 300);

    // Capture frame
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);

    // Convert to blob
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));

    // Close camera
    closeCameraPreview();

    // Process the captured image through OCR
    const fakeEvent = { target: { files: [blob], value: '' } };
    await onFakturaFileSelected(fakeEvent);
}

function startGalleryScan() {
    document.getElementById('fakturaFileInput').click();
}

async function onFakturaFileSelected(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Reset file input for re-selection
    event.target.value = '';

    // Show progress
    const progress = document.getElementById('scanProgress');
    const progressText = document.getElementById('scanProgressText');
    const progressFill = document.getElementById('scanProgressFill');
    progress.classList.remove('hidden');
    progressText.textContent = '📸 Rasm tayyorlanmoqda...';
    progressFill.style.width = '5%';

    try {
        // Read the image
        const imageUrl = URL.createObjectURL(file);

        progressText.textContent = '🧠 OCR yuklanmoqda...';
        progressFill.style.width = '15%';

        // Run Tesseract OCR
        progressText.textContent = '📖 Matn o\'qilmoqda...';
        progressFill.style.width = '25%';

        const result = await Tesseract.recognize(imageUrl, 'rus+eng', {
            logger: (m) => {
                if (m.status === 'recognizing text') {
                    const pct = Math.round(25 + m.progress * 65);
                    progressFill.style.width = pct + '%';
                    progressText.textContent = `📖 Matn o'qilmoqda... ${pct}%`;
                }
            }
        });

        progressText.textContent = '🔍 MXIK kodlar qidirilmoqda...';
        progressFill.style.width = '92%';

        URL.revokeObjectURL(imageUrl);

        // Parse the extracted text
        const extractedText = result.data.text;
        console.log('OCR extracted text:', extractedText);

        const items = parseFakturaText(extractedText);

        progressFill.style.width = '100%';
        progressText.textContent = '✅ Tayyor!';

        setTimeout(() => {
            progress.classList.add('hidden');

            if (items.length === 0) {
                showInvoiceResult('❌ Fakturadan MXIK kodlar topilmadi.\nRasm sifatini tekshirib, qayta urinib ko\'ring.', true);
            } else {
                scannedItems = items;
                showScanResults(items);
            }
        }, 500);

    } catch (error) {
        console.error('OCR error:', error);
        progress.classList.add('hidden');
        showInvoiceResult('❌ OCR xatolik: ' + error.message, true);
    }
}

/**
 * Parse faktura text extracted by OCR.
 * Looks for MXIK codes (long digit sequences 8-17 digits),
 * product names, quantities, prices, and units from the table rows.
 */
function parseFakturaText(text) {
    const items = [];
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 3);

    // Strategy 1: Find MXIK codes (8-17 digit numbers)
    const mxikPattern = /(\d{8,17})/g;
    const allMxikMatches = [];
    lines.forEach((line, idx) => {
        let match;
        while ((match = mxikPattern.exec(line)) !== null) {
            allMxikMatches.push({ code: match[1], lineIdx: idx, line: line });
        }
    });

    // For each MXIK code found, try to extract product info from surrounding text
    for (const mxikMatch of allMxikMatches) {
        const code = mxikMatch.code;
        const line = mxikMatch.line;

        // Skip if code looks like a phone number, bank account, date, etc.
        if (code.length < 8) continue;

        // Look for product info - check known MXIK codes first
        const knownMxik = findMxikByCode(code);

        // Extract numbers from the line that could be quantity/price
        const numbers = [];
        const numPattern = /(\d[\d\s]*[\d,.]?\d*)/g;
        let numMatch;
        const lineWithoutMxik = line.replace(code, '');
        while ((numMatch = numPattern.exec(lineWithoutMxik)) !== null) {
            const numStr = numMatch[1].replace(/\s/g, '').replace(',', '.');
            const num = parseFloat(numStr);
            if (!isNaN(num) && num > 0 && numStr.length < 15) {
                numbers.push(num);
            }
        }

        // Try to find product name from the line text (excluding numbers and code)
        let productName = '';
        if (knownMxik) {
            productName = knownMxik.name;
        } else {
            // Extract text that looks like a product name
            const textParts = line
                .replace(code, '')
                .replace(/[\d\s.,]+/g, ' ')
                .replace(/\s{2,}/g, ' ')
                .trim();
            if (textParts.length > 2) {
                productName = textParts.substring(0, 60);
            }
        }

        // Also check adjacent lines for product name
        if (!productName || productName.length < 3) {
            const adjacentLines = [];
            if (mxikMatch.lineIdx > 0) adjacentLines.push(lines[mxikMatch.lineIdx - 1]);
            if (mxikMatch.lineIdx < lines.length - 1) adjacentLines.push(lines[mxikMatch.lineIdx + 1]);

            for (const adj of adjacentLines) {
                const cleanAdj = adj.replace(/[\d\s.,]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
                if (cleanAdj.length > 4 && !cleanAdj.match(/^[\d\s]+$/)) {
                    productName = cleanAdj.substring(0, 60);
                    break;
                }
            }
        }

        if (!productName) productName = `Mahsulot (${code.substring(0, 8)}...)`;

        // Try to determine unit from text
        let unit = 'ta';
        const unitPatterns = {
            'kg': /кг|килограмм|kg|kilo/i,
            'tonna': /тонн|tonn/i,
            'litr': /литр|litr|л\b/i,
            'metr': /метр|metr|кв\.?\s?м|м\b|квадратн/i,
            'ta': /шт|штук|dona|ta\b/i
        };
        for (const [u, pat] of Object.entries(unitPatterns)) {
            if (pat.test(line)) {
                unit = u;
                break;
            }
            // Check adjacent lines too
            const nextLine = lines[mxikMatch.lineIdx + 1] || '';
            const prevLine = lines[mxikMatch.lineIdx - 1] || '';
            if (pat.test(nextLine) || pat.test(prevLine)) {
                unit = u;
                break;
            }
        }

        // Determine quantity and price from found numbers
        let quantity = 1;
        let price = 0;

        if (knownMxik) {
            price = knownMxik.defaultPrice || 0;
        }

        // Heuristic: smaller number is qty, larger is price
        if (numbers.length >= 2) {
            const sorted = [...numbers].sort((a, b) => a - b);
            // Filter out very large numbers that might be account numbers
            const validNums = sorted.filter(n => n < 100000000);
            if (validNums.length >= 2) {
                quantity = validNums[0] < 10000 ? validNums[0] : 1;
                price = validNums[validNums.length - 1];
            } else if (validNums.length === 1) {
                if (validNums[0] < 1000) quantity = validNums[0];
                else price = validNums[0];
            }
        } else if (numbers.length === 1) {
            if (numbers[0] < 1000) quantity = numbers[0];
            else price = numbers[0];
        }

        // Don't add duplicates
        if (items.find(i => i.mxikCode === code)) continue;

        items.push({
            mxikCode: code,
            productName: productName,
            quantity: quantity || 1,
            price: price || (knownMxik ? knownMxik.defaultPrice : 0),
            unit: knownMxik ? knownMxik.unit : unit,
            icon: knownMxik ? knownMxik.icon : '📦',
            isKnown: !!knownMxik
        });
    }

    return items;
}

function showScanResults(items) {
    const resultsDiv = document.getElementById('scanResults');
    const listDiv = document.getElementById('scanResultsList');
    resultsDiv.classList.remove('hidden');

    listDiv.innerHTML = items.map((item, idx) => `
        <div class="scan-result-item ${item.isKnown ? 'known' : 'unknown'}">
            <div class="scan-result-top">
                <span class="scan-result-icon">${item.icon}</span>
                <div class="scan-result-info">
                    <div class="scan-result-name">${item.productName}</div>
                    <div class="scan-result-mxik">${item.mxikCode}</div>
                    ${item.isKnown ? '<span class="scan-known-badge">✅ Bazada mavjud</span>' : '<span class="scan-new-badge">🆕 Yangi</span>'}
                </div>
            </div>
            <div class="scan-result-fields">
                <div class="scan-field">
                    <label>Miqdor</label>
                    <input type="number" class="form-input scan-field-input" value="${item.quantity}" 
                           onchange="scannedItems[${idx}].quantity = parseFloat(this.value)" min="0" step="any">
                </div>
                <div class="scan-field">
                    <label>Birlik</label>
                    <select class="form-input scan-field-input" onchange="scannedItems[${idx}].unit = this.value">
                        <option value="ta" ${item.unit === 'ta' ? 'selected' : ''}>ta</option>
                        <option value="kg" ${item.unit === 'kg' ? 'selected' : ''}>kg</option>
                        <option value="tonna" ${item.unit === 'tonna' ? 'selected' : ''}>tonna</option>
                        <option value="litr" ${item.unit === 'litr' ? 'selected' : ''}>litr</option>
                        <option value="metr" ${item.unit === 'metr' ? 'selected' : ''}>metr</option>
                        <option value="dona" ${item.unit === 'dona' ? 'selected' : ''}>dona</option>
                    </select>
                </div>
                <div class="scan-field">
                    <label>Narx</label>
                    <input type="number" class="form-input scan-field-input" value="${item.price}" 
                           onchange="scannedItems[${idx}].price = parseFloat(this.value)" min="0">
                </div>
            </div>
        </div>
    `).join('');
}

function closeScanResults() {
    document.getElementById('scanResults').classList.add('hidden');
    scannedItems = [];
}

function confirmScanResults() {
    if (!scannedItems.length) return;

    let successCount = 0;
    let errorMessages = [];

    for (const item of scannedItems) {
        if (!item.quantity || item.quantity <= 0) continue;
        if (!item.price || item.price <= 0) {
            // Try to get price from MXIK database
            const mxik = findMxikByCode(item.mxikCode);
            if (mxik && mxik.defaultPrice) item.price = mxik.defaultPrice;
            else continue; // Skip items without price
        }

        const result = processInvoice({
            type: 'IN',
            mxikCode: item.mxikCode,
            productName: item.productName,
            quantity: item.quantity,
            price: item.price,
            unit: item.unit,
            kontragent: 'Faktura skaneri',
            note: 'OCR orqali skanerlangan'
        });

        if (result.success) {
            successCount++;
        } else {
            errorMessages.push(result.error);
        }
    }

    closeScanResults();
    renderInvoiceList();

    if (successCount > 0) {
        let msg = `✅ ${successCount} ta mahsulot muvaffaqiyatli kirim qilindi!\n`;
        msg += `📸 Faktura skaneri orqali avtomatik qayta ishlandi.`;
        if (errorMessages.length > 0) {
            msg += `\n⚠️ ${errorMessages.length} ta xatolik: ${errorMessages[0]}`;
        }
        showInvoiceResult(msg, false);
    } else {
        showInvoiceResult('❌ Hech qanday mahsulot kirim qilib bo\'lmadi.\n' + (errorMessages[0] || 'Narx yoki miqdor kiritilmagan.'), true);
    }
}

// ── Voice Command Parser ──────────────────────────────────────

const UZBEK_NUMBERS = {
    "bir": 1, "bitta": 1, "ikki": 2, "ikkita": 2, "uch": 3, "uchta": 3,
    "to'rt": 4, "tort": 4, "besh": 5, "beshta": 5, "olti": 6,
    "yetti": 7, "sakkiz": 8, "to'qqiz": 9, "toqqiz": 9,
    "o'n": 10, "on": 10, "yigirma": 20, "o'ttiz": 30, "ottiz": 30,
    "qirq": 40, "ellik": 50, "oltmish": 60, "yetmish": 70,
    "sakson": 80, "to'qson": 90, "toqson": 90, "yuz": 100
};

const SALE_KEYWORDS = ["sotildi", "sotdim", "sotdik", "berildi", "chiqdi", "ketdi", "sotib", "savdo"];
const RESTOCK_KEYWORDS = ["keldi", "keltirildi", "keltirdim", "qo'shildi", "qoshildi", "tushdi", "olindi", "olingan", "kirim", "keltirdik"];

const PRODUCT_ALIASES = {};
DEFAULT_PRODUCTS.forEach(p => {
    PRODUCT_ALIASES[p.nameUz.toLowerCase()] = p.nameUz;
    p.aliases.split(',').forEach(a => {
        PRODUCT_ALIASES[a.trim().toLowerCase()] = p.nameUz;
    });
});

function parseCommand(input) {
    const cleaned = input.trim().toLowerCase().replace(/[.,!?;:'"]/g, '');
    if (!cleaned) return { error: "Bo'sh buyruq." };

    const words = cleaned.split(/\s+/);

    // ── 1. Find ACTION (sotildi / keldi) ──
    let action = null;
    let actionWord = '';
    for (const w of words) {
        for (const kw of SALE_KEYWORDS) {
            if (w.includes(kw) || kw.includes(w) && w.length >= 3) {
                action = 'SUBTRACT';
                actionWord = kw;
                break;
            }
        }
        if (action) break;
        for (const kw of RESTOCK_KEYWORDS) {
            if (w.includes(kw) || kw.includes(w) && w.length >= 3) {
                action = 'ADD';
                actionWord = kw;
                break;
            }
        }
        if (action) break;
    }

    // ── 2. Find PRODUCT (any known alias in the text) ──
    let productName = null;
    // Sort aliases by length (longest first) for best match
    const sortedAliases = Object.entries(PRODUCT_ALIASES)
        .sort((a, b) => b[0].length - a[0].length);

    for (const [alias, canonical] of sortedAliases) {
        if (alias.length < 2) continue;
        // Check if alias appears anywhere in the cleaned text
        if (cleaned.includes(alias)) {
            productName = canonical;
            break;
        }
    }
    // Also check individual words against aliases
    if (!productName) {
        for (const w of words) {
            if (w.length < 2) continue;
            for (const [alias, canonical] of sortedAliases) {
                if (alias.length < 2) continue;
                // Fuzzy: word starts with alias or alias starts with word (min 3 chars)
                if (w === alias || 
                    (w.length >= 3 && alias.startsWith(w)) || 
                    (alias.length >= 3 && w.startsWith(alias))) {
                    productName = canonical;
                    break;
                }
            }
            if (productName) break;
        }
    }

    // ── 3. Find QUANTITY (number in digits or Uzbek words) ──
    let qty = null;
    // First check for digit numbers
    for (const w of words) {
        const num = parseInt(w);
        if (!isNaN(num) && num > 0) {
            qty = num;
            break;
        }
    }
    // Then check for Uzbek number words
    if (!qty) {
        for (const w of words) {
            if (UZBEK_NUMBERS[w]) {
                qty = UZBEK_NUMBERS[w];
                break;
            }
            // Fuzzy match for number words (e.g. "beshta" → 5)
            for (const [numWord, numVal] of Object.entries(UZBEK_NUMBERS)) {
                if (w.includes(numWord) || numWord.includes(w) && w.length >= 3) {
                    qty = numVal;
                    break;
                }
            }
            if (qty) break;
        }
    }

    // ── 4. Find UNIT (ta/kg/tonna/litr/metr/dona) ──
    let unitStr = 'ta';
    const unitMap = {
        'kg': 'kg', 'kilo': 'kg', 'kilogramm': 'kg', 'kilogram': 'kg',
        'tonna': 'tonna', 'tonn': 'tonna', 'ton': 'tonna',
        'litr': 'litr', 'liter': 'litr',
        'metr': 'metr', 'meter': 'metr',
        'dona': 'dona', 'ta': 'ta'
    };
    for (const w of words) {
        for (const [unitKey, unitVal] of Object.entries(unitMap)) {
            if (w === unitKey || w.startsWith(unitKey)) {
                unitStr = unitVal;
                break;
            }
        }
    }

    // ── 5. Build result with smart defaults ──
    // If no action found, try to guess from context
    if (!action) {
        // Default: if "kirim" appears treat as ADD
        if (cleaned.includes('kirim') || cleaned.includes('olib') || cleaned.includes('oldi')) {
            action = 'ADD';
        } else {
            // No action keyword found at all
        }
    }

    // Build helpful error messages
    const missing = [];
    if (!productName) missing.push('mahsulot nomi (masalan: bolta, mix, kalit)');
    if (!qty) missing.push('miqdor (masalan: 5, 10, besh)');
    if (!action) missing.push('amal turi (masalan: sotildi, keldi)');

    if (missing.length > 0) {
        let hint = `Buyruq tushunilmadi: "${input}"\n`;
        hint += `❌ Topilmadi: ${missing.join(', ')}\n`;
        hint += `✅ Namuna: "5 ta bolta sotildi", "10 kg mix keldi"`;
        if (productName) hint += `\n🔍 Mahsulot topildi: ${productName}`;
        if (qty) hint += `\n🔢 Miqdor topildi: ${qty}`;
        if (action) hint += `\n📋 Amal topildi: ${action === 'SUBTRACT' ? 'sotish' : 'kirim'}`;
        return { error: hint };
    }

    return { success: true, productName, quantity: qty, action, unit: unitStr, raw: input };
}

function resolveProduct(str) {
    const lower = str.toLowerCase().trim();
    if (PRODUCT_ALIASES[lower]) return PRODUCT_ALIASES[lower];
    for (const [alias, canonical] of Object.entries(PRODUCT_ALIASES)) {
        if (lower.includes(alias) || alias.includes(lower)) return canonical;
    }
    return null;
}

// ── Execute Command ───────────────────────────────────────────

function executeCommand(cmd) {
    const products = loadProducts();
    const product = products.find(p => p.nameUz === cmd.productName);
    if (!product) return { error: `"${cmd.productName}" bazada topilmadi.` };

    const unit = cmd.unit || 'ta';

    if (cmd.action === "SUBTRACT" && product.stockCount < cmd.quantity) {
        return { error: `Yetarli zaxira yo'q! "${product.nameUz}" uchun faqat ${product.stockCount} ${unit} mavjud.` };
    }

    const delta = cmd.action === "SUBTRACT" ? -cmd.quantity : cmd.quantity;
    product.stockCount += delta;
    saveProducts(products);

    // Record transaction
    const txs = loadTransactions();
    const totalPrice = cmd.quantity * product.price;
    txs.unshift({
        id: txs.length + 1,
        productId: product.id,
        productName: product.nameUz,
        type: cmd.action === "SUBTRACT" ? "OUT" : "IN",
        quantity: cmd.quantity,
        totalPrice,
        timestamp: Date.now(),
        source: "VOICE"
    });
    saveTransactions(txs);

    const actionText = cmd.action === "SUBTRACT" ? "sotildi" : "qo'shildi";
    let msg = `✅ ${cmd.quantity} ${unit} ${product.nameUz} ${actionText}.\n`;
    if (cmd.action === "SUBTRACT") msg += `💰 Jami: ${formatPrice(totalPrice)} so'm\n`;
    msg += `📦 Qoldiq: ${product.stockCount} ${unit}`;
    if (product.stockCount <= product.lowStockThreshold) {
        msg += `\n⚠️ Diqqat! Zaxira kam — faqat ${product.stockCount} ${unit} qoldi!`;
    }

    return { success: true, message: msg, newStock: product.stockCount };
}

// ── Voice Recognition (Web Speech API) ────────────────────────

let recognition = null;
let isListening = false;

function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return null;

    const r = new SpeechRecognition();
    // Try Uzbek first, fallback to Russian (Chrome often transcribes Uzbek as Russian)
    r.lang = 'uz-UZ';
    r.interimResults = true;
    r.maxAlternatives = 5;
    r.continuous = false;

    r.onstart = () => {
        isListening = true;
        document.getElementById('btnSpeak').classList.add('listening');
        document.getElementById('listeningStatus').classList.remove('hidden');
        document.getElementById('listeningText').textContent = '🎤 Gapiring...';
    };

    r.onresult = (event) => {
        const last = event.results[event.results.length - 1];
        const text = last[0].transcript;
        if (last.isFinal) {
            document.getElementById('listeningText').textContent = 'Qayta ishlanmoqda...';
            stopListening();
            processVoiceText(text);
        } else {
            document.getElementById('listeningText').textContent = `🎤 ${text}`;
        }
    };

    r.onerror = (event) => {
        stopListening();
        if (event.error === 'not-allowed') {
            showResult('Mikrofon ruxsati berilmagan. Brauzer sozlamalaridan yoqing.', true);
        } else {
            showResult(`Ovoz tanilmadi (${event.error}). Qo'lda yozing.`, true);
        }
    };

    r.onend = () => { stopListening(); };

    return r;
}

function toggleVoice() {
    if (isListening) {
        stopListening();
        return;
    }

    if (!recognition) recognition = initSpeechRecognition();

    if (recognition) {
        try {
            recognition.start();
        } catch (e) {
            showResult('Ovozni aniqlash mavjud emas. Qo\'lda yozing.', true);
        }
    } else {
        showResult('Bu brauzer ovozni aniqlay olmaydi. Qo\'lda yozing.', true);
    }
}

function stopListening() {
    isListening = false;
    document.getElementById('btnSpeak').classList.remove('listening');
    document.getElementById('listeningStatus').classList.add('hidden');
    if (recognition) try { recognition.stop(); } catch (_) {}
}

function processVoiceText(text) {
    // Show what was heard
    showResult(`🎤 Eshitildi: "${text}"\n⏳ Qayta ishlanmoqda...`, false);

    const parsed = parseCommand(text);
    if (parsed.error) {
        showResult(parsed.error, true);
        return;
    }
    const result = executeCommand(parsed);
    if (result.error) {
        showResult(result.error, true);
    } else {
        showResult(result.message, false);
    }
}

function processTextInput() {
    const input = document.getElementById('textInput');
    const text = input.value.trim();
    if (!text) return;
    processVoiceText(text);
    input.value = '';
}

// ── Result Display ────────────────────────────────────────────

let resultTimeout = null;
function showResult(msg, isError) {
    const card = document.getElementById('resultCard');
    const text = document.getElementById('resultText');
    card.classList.remove('hidden', 'success', 'error');
    card.classList.add(isError ? 'error' : 'success');
    text.textContent = msg;

    if (resultTimeout) clearTimeout(resultTimeout);
    resultTimeout = setTimeout(() => {
        card.classList.add('hidden');
    }, 8000);
}

// ── Screen Navigation ─────────────────────────────────────────

let currentCamera = null;

function openScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');

    // Stop camera and AI detection when leaving scan screen
    if (id !== 'scanScreen') {
        stopDetectionLoop();
        if (currentCamera) {
            currentCamera.getTracks().forEach(t => t.stop());
            currentCamera = null;
        }
    }

    if (id === 'scanScreen') startCamera();
    if (id === 'dashboardScreen') renderDashboard();
    if (id === 'inventoryScreen') renderInventory();
    if (id === 'invoiceScreen') renderInvoiceScreen();
}

// ── Camera / AI Scanner ───────────────────────────────────────

let cocoModel = null;
let detectionLoop = null;
let isDetecting = false;

/**
 * Map of COCO-SSD labels → Uzbek product names.
 * COCO-SSD can detect 80 object types. We map relevant ones
 * to construction tool categories.
 */
const COCO_TO_UZBEK = {
    'scissors': { nameUz: 'qaychi', nameEn: 'Scissors', category: "Qo'l asboblari", icon: '✂️', price: 25000 },
    'knife': { nameUz: 'pichoq', nameEn: 'Knife', category: "Qo'l asboblari", icon: '🔪', price: 15000 },
    'cell phone': { nameUz: 'telefon', nameEn: 'Phone', category: "Elektr asboblari", icon: '📱', price: 500000 },
    'laptop': { nameUz: 'noutbuk', nameEn: 'Laptop', category: "Elektr asboblari", icon: '💻', price: 3000000 },
    'mouse': { nameUz: 'sichqoncha', nameEn: 'Mouse', category: "Elektr asboblari", icon: '🖱️', price: 50000 },
    'keyboard': { nameUz: 'klaviatura', nameEn: 'Keyboard', category: "Elektr asboblari", icon: '⌨️', price: 80000 },
    'bottle': { nameUz: 'shisha', nameEn: 'Bottle', category: "Boshqa", icon: '🍶', price: 5000 },
    'cup': { nameUz: 'stakan', nameEn: 'Cup', category: "Boshqa", icon: '🥤', price: 10000 },
    'book': { nameUz: 'kitob', nameEn: 'Book', category: "Boshqa", icon: '📖', price: 30000 },
    'clock': { nameUz: 'soat', nameEn: 'Clock', category: "Boshqa", icon: '🕐', price: 45000 },
    'vase': { nameUz: 'guldon', nameEn: 'Vase', category: "Boshqa", icon: '🏺', price: 35000 },
    'toothbrush': { nameUz: 'tish cho\'tkasi', nameEn: 'Toothbrush', category: "Boshqa", icon: '🪥', price: 8000 },
    'hair drier': { nameUz: 'fen', nameEn: 'Hair Dryer', category: "Elektr asboblari", icon: '💨', price: 120000 },
    'remote': { nameUz: 'pult', nameEn: 'Remote', category: "Elektr asboblari", icon: '📡', price: 25000 },
    'backpack': { nameUz: 'ryukzak', nameEn: 'Backpack', category: "Boshqa", icon: '🎒', price: 150000 },
    'umbrella': { nameUz: 'soyabon', nameEn: 'Umbrella', category: "Boshqa", icon: '☂️', price: 40000 },
    'handbag': { nameUz: 'sumka', nameEn: 'Handbag', category: "Boshqa", icon: '👜', price: 100000 },
    'tie': { nameUz: 'galstuk', nameEn: 'Tie', category: "Boshqa", icon: '👔', price: 35000 },
    'potted plant': { nameUz: 'gul', nameEn: 'Plant', category: "Boshqa", icon: '🪴', price: 20000 },
    'chair': { nameUz: 'stul', nameEn: 'Chair', category: "Qurilish materiallari", icon: '🪑', price: 200000 },
    'tv': { nameUz: 'televizor', nameEn: 'TV', category: "Elektr asboblari", icon: '📺', price: 2000000 },
    'sports ball': { nameUz: 'to\'p', nameEn: 'Ball', category: "Boshqa", icon: '⚽', price: 50000 },
    'tennis racket': { nameUz: 'raketka', nameEn: 'Racket', category: "Boshqa", icon: '🏸', price: 80000 },
    'spoon': { nameUz: 'qoshiq', nameEn: 'Spoon', category: "Boshqa", icon: '🥄', price: 5000 },
    'fork': { nameUz: 'vilka', nameEn: 'Fork', category: "Boshqa", icon: '🍴', price: 5000 },
    'bowl': { nameUz: 'kosa', nameEn: 'Bowl', category: "Boshqa", icon: '🥣', price: 15000 },
    'banana': { nameUz: 'banan', nameEn: 'Banana', category: "Boshqa", icon: '🍌', price: 15000 },
    'apple': { nameUz: 'olma', nameEn: 'Apple', category: "Boshqa", icon: '🍎', price: 10000 },
    'orange': { nameUz: 'apelsin', nameEn: 'Orange', category: "Boshqa", icon: '🍊', price: 12000 },
    'person': null, // Skip people
    'car': null,
    'truck': null,
    'bicycle': null,
    'motorcycle': null
};

async function startCamera() {
    const video = document.getElementById('cameraFeed');
    const hint = document.getElementById('scanHint');
    const loadingEl = document.getElementById('modelLoading');
    const badge = document.getElementById('detectionBadge');

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
        });
        currentCamera = stream;
        video.srcObject = stream;

        // Wait for video to be ready
        await new Promise(resolve => {
            video.onloadeddata = resolve;
        });

        // Load COCO-SSD model
        hint.textContent = '🧠 AI model yuklanmoqda...';
        loadingEl.classList.remove('hidden');

        if (!cocoModel) {
            try {
                cocoModel = await cocoSsd.load({ base: 'lite_mobilenet_v2' });
            } catch (e) {
                cocoModel = null;
            }
        }

        loadingEl.classList.add('hidden');

        if (cocoModel) {
            hint.textContent = '🧠 AI tayyor — asboblarni ko\'rsating!';
            badge.classList.remove('hidden');
            startDetectionLoop(video);
        } else {
            hint.textContent = '⚠️ AI model yuklanmadi — mahsulotlar ro\'yxati:';
            showProductCatalog();
        }
    } catch (e) {
        loadingEl.classList.add('hidden');
        hint.textContent = '⚠️ Kamera ishga tushmadi: ' + e.message;
        showProductCatalog();
    }
}

function startDetectionLoop(video) {
    if (isDetecting) return;
    isDetecting = true;

    const canvas = document.getElementById('detectionCanvas');
    const ctx = canvas.getContext('2d');

    async function detect() {
        if (!isDetecting || !cocoModel || !currentCamera) return;

        // Match canvas size to video
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        try {
            const predictions = await cocoModel.detect(video, 10, 0.4);
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const validDetections = [];

            predictions.forEach(pred => {
                const label = pred.class.toLowerCase();

                // Skip irrelevant detections (people, vehicles)
                if (COCO_TO_UZBEK[label] === null) return;

                const [x, y, w, h] = pred.bbox;
                const conf = Math.round(pred.score * 100);
                const products = loadProducts();
                const mapping = COCO_TO_UZBEK[label];

                // Check if this detected item exists in inventory
                let existingProduct = null;
                if (mapping) {
                    existingProduct = products.find(p =>
                        p.nameUz.toLowerCase() === mapping.nameUz.toLowerCase()
                    );
                }

                // Draw bounding box
                const isInInventory = !!existingProduct;
                const boxColor = isInInventory
                    ? (existingProduct.stockCount <= existingProduct.lowStockThreshold ? '#F44336' : '#4CAF50')
                    : '#FF9800';

                ctx.strokeStyle = boxColor;
                ctx.lineWidth = 3;
                ctx.strokeRect(x, y, w, h);

                // Draw label background
                const labelText = mapping ? mapping.nameUz : label;
                const displayText = `${labelText} (${conf}%)`;
                ctx.font = 'bold 14px Inter, sans-serif';
                const textWidth = ctx.measureText(displayText).width;

                ctx.fillStyle = boxColor;
                ctx.fillRect(x, y - 24, textWidth + 12, 24);
                ctx.fillStyle = '#fff';
                ctx.fillText(displayText, x + 6, y - 7);

                // If in inventory, show stock
                if (existingProduct) {
                    const stockText = `📦 ${existingProduct.stockCount} ta`;
                    ctx.fillStyle = boxColor;
                    ctx.fillRect(x, y + h, ctx.measureText(stockText).width + 12, 22);
                    ctx.fillStyle = '#fff';
                    ctx.font = '12px Inter, sans-serif';
                    ctx.fillText(stockText, x + 6, y + h + 15);
                }

                validDetections.push({
                    label: label,
                    confidence: conf,
                    mapping: mapping,
                    existingProduct: existingProduct
                });
            });

            // Update detection badge
            const badge = document.getElementById('detectionBadge');
            if (validDetections.length > 0) {
                badge.textContent = validDetections.length;
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }

            // Update detection results panel
            updateDetectionResults(validDetections);
        } catch (e) {
            // Detection error, continue loop
        }

        // Continue loop at ~5fps
        detectionLoop = setTimeout(detect, 200);
    }

    detect();
}

function stopDetectionLoop() {
    isDetecting = false;
    if (detectionLoop) {
        clearTimeout(detectionLoop);
        detectionLoop = null;
    }
}

/**
 * Update the panel below camera with detected items.
 * Shows existing products with stock info, and new products with "Add" button.
 */
function updateDetectionResults(detections) {
    const div = document.getElementById('detectedProducts');
    const hint = document.getElementById('scanHint');

    if (detections.length === 0) {
        hint.textContent = '🧠 AI skanerlayapti — asboblarni ko\'rsating...';
        div.innerHTML = '';
        return;
    }

    hint.textContent = `🎯 ${detections.length} ta ob'ekt aniqlandi`;

    // Deduplicate by label
    const seen = {};
    const unique = detections.filter(d => {
        if (seen[d.label]) return false;
        seen[d.label] = true;
        return true;
    });

    div.innerHTML = unique.map(d => {
        const icon = d.mapping ? d.mapping.icon : '📦';
        const name = d.mapping ? d.mapping.nameUz : d.label;
        const confPct = d.confidence;

        if (d.existingProduct) {
            // Existing product in inventory
            const p = d.existingProduct;
            const isLow = p.stockCount <= p.lowStockThreshold;
            return `<div class="detected-item ${isLow ? 'low-stock' : ''}">
                <div>
                    <span style="font-size:20px;margin-right:8px;">${icon}</span>
                    <span class="detected-item-name">${p.nameUz}</span>
                    <span style="color:var(--text-muted);font-size:12px;"> (${p.name})</span>
                </div>
                <div class="detected-item-info">
                    <div style="font-weight:600;color:${isLow ? 'var(--accent-red)' : 'var(--accent-green)'}">${p.stockCount} ta</div>
                    <div>${formatPrice(p.price)} so'm</div>
                    <div class="confidence-bar"><div class="confidence-fill" style="width:${confPct}%"></div></div>
                </div>
            </div>`;
        } else {
            // New item not in inventory — offer to add
            const escapedLabel = d.label.replace(/'/g, "\\'");
            return `<div class="detected-item new-item">
                <div>
                    <span style="font-size:20px;margin-right:8px;">${icon}</span>
                    <span class="detected-item-name">${name}</span>
                    <span style="color:var(--accent-orange);font-size:11px;"> YANGI</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                    <div class="confidence-bar"><div class="confidence-fill" style="width:${confPct}%"></div></div>
                    <button class="scan-add-btn" onclick="addDetectedToInventory('${escapedLabel}')">
                        ➕ Qo'shish
                    </button>
                </div>
            </div>`;
        }
    }).join('');
}

/**
 * Called when user clicks "Add to Inventory" on a detected item.
 * Pre-fills the product modal with detected item info.
 */
function addDetectedToInventory(cocoLabel) {
    const mapping = COCO_TO_UZBEK[cocoLabel];

    // Pre-fill and open the product modal
    const modal = document.getElementById('productModal');
    document.getElementById('modalTitle').textContent = '➕ Aniqlangan mahsulot';
    document.getElementById('editProductId').value = '';
    document.getElementById('prodNameUz').value = mapping ? mapping.nameUz : cocoLabel;
    document.getElementById('prodNameEn').value = mapping ? mapping.nameEn : cocoLabel;
    document.getElementById('prodCategory').value = mapping ? mapping.category : 'Boshqa';
    document.getElementById('prodPrice').value = mapping ? mapping.price : '';
    document.getElementById('prodStock').value = '1';
    document.getElementById('prodLowStock').value = '5';
    document.getElementById('prodAliases').value = cocoLabel;
    document.getElementById('prodUnit').value = 'ta';
    modal.classList.remove('hidden');
}

/**
 * Fallback: show product catalog when camera or model is unavailable.
 */
function showProductCatalog() {
    const products = loadProducts();
    const div = document.getElementById('detectedProducts');
    div.innerHTML = products.map(p => {
        const isLow = p.stockCount <= p.lowStockThreshold;
        const icon = PRODUCT_ICONS[p.nameUz] || '📦';
        return `<div class="detected-item ${isLow ? 'low-stock' : ''}">
            <div>
                <span style="font-size:20px;margin-right:8px;">${icon}</span>
                <span class="detected-item-name">${p.nameUz}</span>
            </div>
            <div class="detected-item-info">
                <div style="font-weight:600;color:${isLow ? 'var(--accent-red)' : 'var(--accent-green)'}">${p.stockCount} ta</div>
                <div>${formatPrice(p.price)} so'm</div>
            </div>
        </div>`;
    }).join('');
}

// ── Dashboard ─────────────────────────────────────────────────

let profitChartInstance = null;
let topItemsChartInstance = null;

function renderDashboard() {
    const txs = loadTransactions();
    const products = loadProducts();
    const now = Date.now();
    const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);

    // Today's income (sales = OUT)
    const todaySales = txs
        .filter(t => t.type === 'OUT' && t.timestamp >= todayStart.getTime())
        .reduce((sum, t) => sum + t.totalPrice, 0);

    // Today's expense (restocks = IN)
    const todayRestocks = txs
        .filter(t => t.type === 'IN' && t.timestamp >= todayStart.getTime())
        .reduce((sum, t) => sum + t.totalPrice, 0);

    // Net profit
    const netProfit = todaySales - todayRestocks;

    document.getElementById('todayChiqim').textContent = formatPrice(todaySales) + " so'm";
    document.getElementById('todayKirim').textContent = formatPrice(todayRestocks) + " so'm";

    const profitEl = document.getElementById('todayProfit');
    profitEl.textContent = (netProfit >= 0 ? '+' : '') + formatPrice(netProfit) + " so'm";
    profitEl.style.color = netProfit >= 0 ? '#4CAF50' : '#F44336';

    // Daily profit for last 7 days
    const dailyData = {};
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now - i * 86400000);
        const key = `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
        dailyData[key] = 0;
    }
    txs.filter(t => t.type === 'OUT' && t.timestamp >= now - 7 * 86400000).forEach(t => {
        const d = new Date(t.timestamp);
        const key = `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
        if (dailyData[key] !== undefined) dailyData[key] += t.totalPrice;
    });

    // Top sold items
    const soldCounts = {};
    txs.filter(t => t.type === 'OUT' && t.timestamp >= now - 7 * 86400000).forEach(t => {
        soldCounts[t.productName] = (soldCounts[t.productName] || 0) + t.quantity;
    });
    const topItems = Object.entries(soldCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    // Render charts
    renderProfitChart(dailyData);
    renderTopItemsChart(topItems);

    // Render kirim/chiqim product tables
    renderSoldItemsTable(txs);
    renderRestockedItemsTable(txs);

    // Render all transactions
    renderRecentTransactions(txs.slice(0, 30));
}

/**
 * Tab switching for the dashboard report views.
 */
function switchReportTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.report-tab').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Update tab content
    document.querySelectorAll('.report-tab-content').forEach(c => c.classList.remove('active'));
    const tabEl = document.getElementById('tab' + tabName.charAt(0).toUpperCase() + tabName.slice(1));
    if (tabEl) tabEl.classList.add('active');
}

/**
 * Render sold items table — grouped by product with quantity and total sum.
 */
function renderSoldItemsTable(txs) {
    const div = document.getElementById('soldItemsTable');
    const now = Date.now();
    const salesTxs = txs.filter(t => t.type === 'OUT' && t.timestamp >= now - 7 * 86400000);

    // Group by product
    const grouped = {};
    salesTxs.forEach(t => {
        if (!grouped[t.productName]) {
            grouped[t.productName] = { qty: 0, total: 0, count: 0 };
        }
        grouped[t.productName].qty += t.quantity;
        grouped[t.productName].total += t.totalPrice;
        grouped[t.productName].count++;
    });

    const sorted = Object.entries(grouped).sort((a, b) => b[1].total - a[1].total);
    const totalSold = sorted.reduce((sum, [_, v]) => sum + v.total, 0);

    let html = `<div class="report-table-header">
        <span>Mahsulot</span>
        <span style="text-align:center">Soni</span>
        <span style="text-align:right">Summa</span>
    </div>`;

    if (sorted.length === 0) {
        html += '<p style="color:var(--text-muted);text-align:center;padding:16px;">Hali sotilgan tovar yo\'q</p>';
    } else {
        html += sorted.map(([name, data]) => {
            const icon = PRODUCT_ICONS[name] || '📦';
            const products = loadProducts();
            const p = products.find(x => x.nameUz === name);
            const unit = getProductUnit(p);
            return `<div class="report-row">
                <div class="product-name">
                    <span>${icon}</span>
                    <span>${name}</span>
                </div>
                <div class="product-qty">${data.qty} ${unit}</div>
                <div class="product-sum income">${formatPrice(data.total)} so'm</div>
            </div>`;
        }).join('');
    }

    div.innerHTML = html;
    document.getElementById('totalSoldAmount').textContent = formatPrice(totalSold) + " so'm";
}

/**
 * Render restocked items table — grouped by product with quantity and total sum.
 */
function renderRestockedItemsTable(txs) {
    const div = document.getElementById('restockedItemsTable');
    const now = Date.now();
    const restockTxs = txs.filter(t => t.type === 'IN' && t.timestamp >= now - 7 * 86400000);

    // Group by product
    const grouped = {};
    restockTxs.forEach(t => {
        if (!grouped[t.productName]) {
            grouped[t.productName] = { qty: 0, total: 0, count: 0 };
        }
        grouped[t.productName].qty += t.quantity;
        grouped[t.productName].total += t.totalPrice;
        grouped[t.productName].count++;
    });

    const sorted = Object.entries(grouped).sort((a, b) => b[1].total - a[1].total);
    const totalRestocked = sorted.reduce((sum, [_, v]) => sum + v.total, 0);

    let html = `<div class="report-table-header">
        <span>Mahsulot</span>
        <span style="text-align:center">Soni</span>
        <span style="text-align:right">Summa</span>
    </div>`;

    if (sorted.length === 0) {
        html += '<p style="color:var(--text-muted);text-align:center;padding:16px;">Hali kirim qilingan tovar yo\'q</p>';
    } else {
        html += sorted.map(([name, data]) => {
            const icon = PRODUCT_ICONS[name] || '📦';
            const products = loadProducts();
            const p = products.find(x => x.nameUz === name);
            const unit = getProductUnit(p);
            return `<div class="report-row">
                <div class="product-name">
                    <span>${icon}</span>
                    <span>${name}</span>
                </div>
                <div class="product-qty">${data.qty} ${unit}</div>
                <div class="product-sum expense">${formatPrice(data.total)} so'm</div>
            </div>`;
        }).join('');
    }

    div.innerHTML = html;
    document.getElementById('totalRestockedAmount').textContent = formatPrice(totalRestocked) + " so'm";
}

/**
 * Determine the unit label for a product based on its name/category.
 */
function getProductUnit(product) {
    if (!product) return 'ta';
    // Use stored unit if available
    if (product.unit) return product.unit;
    // Fallback: guess from name
    const name = product.nameUz.toLowerCase();
    if (['mix', 'vint', 'bolt'].includes(name)) return 'kg';
    if (['sement'].includes(name)) return 'kg';
    return 'ta';
}

function renderProfitChart(data) {
    const ctx = document.getElementById('profitChart');
    if (profitChartInstance) profitChartInstance.destroy();

    profitChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(data),
            datasets: [{
                label: "Kunlik daromad (so'm)",
                data: Object.values(data),
                backgroundColor: 'rgba(76, 175, 80, 0.7)',
                borderColor: '#4CAF50',
                borderWidth: 1,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#fff' } },
                tooltip: {
                    callbacks: {
                        label: ctx => formatPrice(ctx.raw) + " so'm"
                    }
                }
            },
            scales: {
                x: { ticks: { color: '#aaa' }, grid: { display: false } },
                y: {
                    ticks: {
                        color: '#aaa',
                        callback: v => formatPrice(v)
                    },
                    grid: { color: 'rgba(255,255,255,0.06)' },
                    beginAtZero: true
                }
            }
        }
    });
}

function renderTopItemsChart(data) {
    const ctx = document.getElementById('topItemsChart');
    if (topItemsChartInstance) topItemsChartInstance.destroy();

    const colors = ['#FF9800', '#2196F3', '#9C27B0', '#F44336', '#00BCD4'];

    topItemsChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.map(d => d[0]),
            datasets: [{
                label: "Sotilgan (dona)",
                data: data.map(d => d[1]),
                backgroundColor: data.map((_, i) => colors[i % colors.length] + 'BB'),
                borderColor: data.map((_, i) => colors[i % colors.length]),
                borderWidth: 1,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            indexAxis: 'y',
            plugins: {
                legend: { labels: { color: '#fff' } },
                tooltip: {
                    callbacks: { label: ctx => ctx.raw + ' ta' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#aaa', stepSize: 1 },
                    grid: { color: 'rgba(255,255,255,0.06)' },
                    beginAtZero: true
                },
                y: { ticks: { color: '#fff' }, grid: { display: false } }
            }
        }
    });
}

function renderRecentTransactions(txs) {
    const div = document.getElementById('recentTransactions');
    if (!txs.length) {
        div.innerHTML = '<p style="color:var(--text-muted);text-align:center;">Hali amallar yo\'q</p>';
        return;
    }

    div.innerHTML = txs.map(t => {
        const d = new Date(t.timestamp);
        const time = `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
        const icon = PRODUCT_ICONS[t.productName] || '📦';
        const isSale = t.type === 'OUT';
        return `<div class="tx-item">
            <div>
                <span>${icon}</span>
                <span>${t.productName}</span>
                <span class="tx-type ${isSale ? 'sale' : 'restock'}">${isSale ? '− ' + t.quantity : '+ ' + t.quantity}</span>
            </div>
            <div style="text-align:right">
                <div style="font-weight:600;color:${isSale ? '#ef9a9a' : '#a5d6a7'}">${isSale ? '-' : '+'}${formatPrice(t.totalPrice)}</div>
                <div style="font-size:11px;color:var(--text-muted)">${time}</div>
            </div>
        </div>`;
    }).join('');
}

// ── Inventory ─────────────────────────────────────────────────

function renderInventory() {
    const products = loadProducts();
    const div = document.getElementById('inventoryList');

    div.innerHTML = products.map(p => {
        const isLow = p.stockCount <= p.lowStockThreshold;
        const icon = PRODUCT_ICONS[p.nameUz] || '📦';
        return `<div class="inv-item">
            <div class="inv-icon">${icon}</div>
            <div class="inv-details">
                <div class="inv-name">${p.nameUz} <span style="color:var(--text-muted);font-size:12px;">(${p.name})</span></div>
                <div class="inv-category">${p.category}</div>
            </div>
            <div class="inv-stock">
                <div class="inv-count ${isLow ? 'low' : 'ok'}">${p.stockCount} ${p.unit || 'ta'}</div>
                <div class="inv-price">${formatPrice(p.price)} so'm</div>
            </div>
            <div class="inv-actions">
                <button class="inv-edit-btn" onclick="editProduct(${p.id})" title="Tahrirlash">✏️</button>
                <button class="inv-del-btn" onclick="deleteProduct(${p.id})" title="O'chirish">🗑️</button>
            </div>
        </div>`;
    }).join('');
}

// ── Product Modal (Add / Edit) ────────────────────────────────

function openProductModal(productId = null) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('modalTitle');

    // Clear form
    document.getElementById('editProductId').value = '';
    document.getElementById('prodNameUz').value = '';
    document.getElementById('prodNameEn').value = '';
    document.getElementById('prodCategory').value = "Qo'l asboblari";
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodStock').value = '';
    document.getElementById('prodLowStock').value = '5';
    document.getElementById('prodAliases').value = '';
    document.getElementById('prodUnit').value = 'ta';

    if (productId) {
        // Edit mode
        const products = loadProducts();
        const p = products.find(x => x.id === productId);
        if (!p) return;

        title.textContent = '✏️ Mahsulotni tahrirlash';
        document.getElementById('editProductId').value = p.id;
        document.getElementById('prodNameUz').value = p.nameUz;
        document.getElementById('prodNameEn').value = p.name;
        document.getElementById('prodCategory').value = p.category;
        document.getElementById('prodPrice').value = p.price;
        document.getElementById('prodStock').value = p.stockCount;
        document.getElementById('prodLowStock').value = p.lowStockThreshold;
        document.getElementById('prodAliases').value = p.aliases;
        document.getElementById('prodUnit').value = p.unit || 'ta';
    } else {
        title.textContent = '➕ Yangi mahsulot';
    }

    modal.classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

function editProduct(productId) {
    openProductModal(productId);
}

let pendingDeleteId = null;

function deleteProduct(productId) {
    const products = loadProducts();
    const p = products.find(x => x.id === productId);
    if (!p) return;

    // Store the ID and show custom confirmation modal
    pendingDeleteId = productId;
    document.getElementById('confirmMessage').textContent = `"${p.nameUz}" ni o'chirishni xohlaysizmi?`;
    document.getElementById('confirmModal').classList.remove('hidden');
}

function confirmDeleteAction() {
    if (pendingDeleteId === null) return;

    const products = loadProducts();
    const filtered = products.filter(x => x.id !== pendingDeleteId);
    saveProducts(filtered);
    rebuildAliases();
    renderInventory();

    pendingDeleteId = null;
    document.getElementById('confirmModal').classList.add('hidden');
}

function cancelDelete() {
    pendingDeleteId = null;
    document.getElementById('confirmModal').classList.add('hidden');
}

function saveProduct() {
    const editId = document.getElementById('editProductId').value;
    const nameUz = document.getElementById('prodNameUz').value.trim();
    const nameEn = document.getElementById('prodNameEn').value.trim();
    const category = document.getElementById('prodCategory').value;
    const price = parseFloat(document.getElementById('prodPrice').value);
    const stock = parseInt(document.getElementById('prodStock').value);
    const lowStock = parseInt(document.getElementById('prodLowStock').value) || 5;
    const aliases = document.getElementById('prodAliases').value.trim();
    const unit = document.getElementById('prodUnit').value;

    // Validation
    if (!nameUz) { alert("Mahsulot nomini kiriting!"); return; }
    if (isNaN(price) || price <= 0) { alert("Narxni kiriting!"); return; }
    if (isNaN(stock) || stock < 0) { alert("Sonini kiriting!"); return; }

    const products = loadProducts();

    if (editId) {
        // Update existing
        const idx = products.findIndex(p => p.id === parseInt(editId));
        if (idx === -1) return;

        products[idx].nameUz = nameUz;
        products[idx].name = nameEn || nameUz;
        products[idx].category = category;
        products[idx].price = price;
        products[idx].stockCount = stock;
        products[idx].lowStockThreshold = lowStock;
        products[idx].aliases = aliases;
        products[idx].unit = unit;
    } else {
        // Add new
        const maxId = products.reduce((max, p) => Math.max(max, p.id), 0);
        products.push({
            id: maxId + 1,
            name: nameEn || nameUz,
            nameUz: nameUz,
            aliases: aliases,
            category: category,
            stockCount: stock,
            price: price,
            lowStockThreshold: lowStock,
            unit: unit
        });
    }

    saveProducts(products);
    rebuildAliases();
    closeProductModal();
    renderInventory();
}

/**
 * Rebuild the PRODUCT_ALIASES dictionary from the current product list.
 * This is needed when products are added, edited, or deleted so that
 * the voice command parser can recognize the new product names.
 */
function rebuildAliases() {
    // Clear existing aliases
    Object.keys(PRODUCT_ALIASES).forEach(k => delete PRODUCT_ALIASES[k]);

    // Rebuild from current products
    const products = loadProducts();
    products.forEach(p => {
        PRODUCT_ALIASES[p.nameUz.toLowerCase()] = p.nameUz;
        if (p.aliases) {
            p.aliases.split(',').forEach(a => {
                const alias = a.trim().toLowerCase();
                if (alias) PRODUCT_ALIASES[alias] = p.nameUz;
            });
        }
    });
}

// ── Utility ───────────────────────────────────────────────────

function formatPrice(num) {
    return Math.floor(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

// ── Init ──────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadTransactions();
    recognition = initSpeechRecognition();
});

