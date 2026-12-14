// ===== التصنيفات =====
const CATEGORIES = [
  { key: 'all', label: 'الكل', icon: '📦' },
  { key: 'floors', label: 'منظفات أرضيات', icon: '🧴' },
  { key: 'sanitary', label: 'منظفات صحية', icon: '🚽' },
  { key: 'laundry', label: 'منظفات غسيل', icon: '👕' },
  { key: 'dishwashing', label: 'منظفات أواني', icon: '🍽️' },
  { key: 'glass', label: 'منظفات زجاج', icon: '🪟' },
  { key: 'air', label: 'معطرات جو', icon: '🌸' },
  { key: 'tools', label: 'أدوات', icon: '🧹' },
  // تصنيفات إضافية (طلب صاحب المحل)
  { key: 'tissues', label: 'مناديل', icon: '🧻' },
  { key: 'towels', label: 'فوط', icon: '🧺' },
  { key: 'pads', label: 'فوط صحية', icon: '🩹' },
  { key: 'facecare', label: 'صابون وش', icon: '🧼' },
  { key: 'raw', label: 'خامات', icon: '⚗️' },
  { key: 'insecticide', label: 'مبيد حشري', icon: '🐜' },
  { key: 'diapers', label: 'حفاضات', icon: '🧷' },
  { key: 'scourers', label: 'سلك مواعين', icon: '🌀' },
  { key: 'creams', label: 'كريمات', icon: '🧴' },
  { key: 'oils', label: 'زيوت', icon: '🛢️' },
  { key: 'gel', label: 'جيل', icon: '💧' },
  { key: 'sweet', label: 'سويت', icon: '🍬' },
  { key: 'toothpaste', label: 'معجون أسنان', icon: '🦷' },
  { key: 'shave-cream', label: 'كريم حلاقة', icon: '💈' },
  { key: 'razors', label: 'مكن حلاقة', icon: '🪒' },
  { key: 'combs', label: 'أمشاط', icon: '💇' },
  { key: 'adhesive', label: 'لاصق', icon: '📎' },
  { key: 'shoe-polish', label: 'ورنيش أحذية', icon: '👞' },
  { key: 'cream-bath', label: 'حمام كريم', icon: '🛁' },
  { key: 'sponges', label: 'سبونشا', icon: '🧽' },
  { key: 'bakhoor', label: 'بخور', icon: '🪔' },
  { key: 'garbage-bags', label: 'شنط زبالة', icon: '🗑️' },
  { key: 'bags', label: 'أكياس', icon: '🛍️' },
  { key: 'other', label: 'أخرى', icon: '📦' },
];

const EMOJI_OPTIONS = ['🧴','🧼','🚽','👕','🍽️','🪟','🌸','🧹','🧽','🪣','🧯','💧','🧿','📦','⚗️','🧪','🪒','🪥','🦷','🪮','💇','🛍️','🌫️','🧷','🧹','🧴','🧴','🧴','🧴','🧴'];

// قوالب أصناف جاهزة لمحلات المنظفات
const ITEM_TEMPLATES = [
  { name: 'صابون يد', emoji: '🧼', category: 'sanitary' },
  { name: 'أزايز كبيرة', emoji: '🧴', category: 'other' },
  { name: 'أزايز صغيرة', emoji: '🧴', category: 'other' },
  { name: 'سلم مواعين', emoji: '🍽️', category: 'dishwashing' },
  { name: 'ممسحة', emoji: '🧹', category: 'tools' },
  { name: 'أكياس', emoji: '📦', category: 'other' },
  { name: 'شنط بلاستك', emoji: '🛍️', category: 'other' },
  { name: 'مكن حلاقة', emoji: '🪒', category: 'tools' },
  { name: 'كريمات', emoji: '🧴', category: 'other' },
  { name: 'شامبو', emoji: '🧴', category: 'other' },
  { name: 'إسفنج', emoji: '🧽', category: 'dishwashing' },
  { name: 'بخاخة', emoji: '🌫️', category: 'tools' },
  { name: 'أمشاط كبيرة', emoji: '💇', category: 'tools' },
  { name: 'أمشاط صغيرة', emoji: '💇', category: 'tools' },
  { name: 'فرشاة شعر', emoji: '🪮', category: 'tools' },
  { name: 'فرش أسنان', emoji: '🪥', category: 'other' },
  { name: 'معجون أسنان', emoji: '🦷', category: 'other' },
  { name: 'زيت شعر', emoji: '💧', category: 'other' },
  { name: 'حفاض', emoji: '🧷', category: 'other' },
  { name: 'معطر', emoji: '🌸', category: 'air' },
];

// ===== بيانات فارغة - المستخدم يملأها =====
let ITEMS = [];
let SUPPLIERS = [];
let PURCHASES = [];
let MOVEMENTS = [];
let SHOP = []; // رف المحل — اللي بيتسحب من المخزن بيظهر هنا (واحد لكل صنف)
let BARRELS = []; // البراميل — قايمة مستقلة في صفحة المحل بتحكم كامل
let nextMovementId = 1;
let REVENUES = [];
let EXPENSES = [];
let SALES = [];
let cashReserve = 0; // الخزنة
let reserveLog = []; // سجل عمليات الخزنة
let reserveSettings = { target: 0, autoPercent: 0, alert: false }; // إعدادات
let nextSaleId = 1;
const HISTORY = [];

// لا حاجة لـ seedMovements - التطبيق يبدأ فارغاً
function seedMovements() {}

// ===== الحفظ الدائم للبيانات (حتى لا تُمسح عند التحديث أو الخروج) =====
const STORAGE_KEY = 'lulu_app_data';
function saveData() {
  try {
    // الصور بتتخزن في IndexedDB — مش جوه localStorage عشان ما تملّيش المساحة (5 ميجا بس)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(buildDataPayload()));
    // وقت آخر حفظ محلي — بيتقارن بوقت آخر تعديل سحابي عند فتح التطبيق على أي جهاز
    localStorage.setItem('lulu_saved_at', new Date().toISOString());
    // رفع تلقائي للسحابة (لو فيه حساب متزامن) — عشان نفس البيانات تظهر على أي جهاز
    scheduleCloudSync();
  } catch (e) {
    console.error('خطأ في حفظ البيانات:', e);
    if (!window.__quotaWarned && e && (e.name === 'QuotaExceededError' || e.code === 22)) {
      window.__quotaWarned = true;
      if (typeof showToast === 'function') showToast('⚠ مساحة التخزين ممتلئة — البيانات الجديدة مش هتتحفظ!');
    }
  }
}

// ===== تخزين صور المنتجات في IndexedDB (مساحة أكبر بكثير من localStorage) =====
// ده بيمنع اختفاء الصور بعد التحديث: localStorage بيمتلي بعد كام صورة وبيقع بصمت
const IMG_DB = 'lulu_images_db';
function idbOpen() {
  return new Promise((resolve, reject) => {
    try {
      const req = indexedDB.open(IMG_DB, 1);
      req.onupgradeneeded = () => { try { req.result.createObjectStore('images'); } catch (e) {} };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch (e) { reject(e); }
  });
}
async function idbPut(key, dataUrl) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('images', 'readwrite');
    tx.objectStore('images').put(dataUrl, key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}
async function idbGet(key) {
  const db = await idbOpen();
  return new Promise((resolve) => {
    const tx = db.transaction('images', 'readonly');
    const r = tx.objectStore('images').get(key);
    r.onsuccess = () => resolve(r.result || null);
    r.onerror = () => resolve(null);
  });
}
async function idbDelete(key) {
  try { const db = await idbOpen(); const tx = db.transaction('images', 'readwrite'); tx.objectStore('images').delete(key); } catch (e) {}
}

// استرجاع صور الأصناف من IndexedDB + ترحيل الصور القديمة من localStorage
async function restoreItemImages() {
  try {
    let migrated = false;
    for (const it of ITEMS) {
      if (it.image && !it.hasImage) {
        try { await idbPut('item_' + it.id, it.image); } catch (e) {}
        it.hasImage = true;
        migrated = true;
        // صورة قديمة من localStorage → ارفعها للسحابة كمان
        cloudQueueImage('item_' + it.id, it.image);
      } else if (!it.image && it.hasImage) {
        const d = await idbGet('item_' + it.id);
        if (d) it.image = d;
      }
    }
    if (migrated) saveData();
  } catch (e) { console.error('restoreItemImages:', e); }
  if (typeof renderInventory === 'function') {
    try { renderInventory(); renderDashboard(); renderSales(); } catch (e) {}
  }
}

// ===== التواريخ وقفيل اليوم =====
// أي حركات إيراد/مصروف من أيام سابقة (أو من قبل إضافة التواريخ) تتنقل تلقائياً للسجل بتاريخها
// عشان كل يوم يبدأ نضيف والقديم يفضل محفوظ
function archiveOldDays() {
  const t = nowDateStr();
  const byDate = {};
  const keepRev = [], keepExp = [];
  REVENUES.forEach(r => {
    const d = r.date || t; // حركة من غير تاريخ = تُعتبر من حركات النهاردة
    if (d === t) { keepRev.push(r); return; }
    const g = byDate[d] = byDate[d] || { rev: 0, exp: 0, revenues: [], expenses: [] };
    g.rev += r.amount; g.revenues.push(r);
  });
  EXPENSES.forEach(e => {
    const d = e.date || t; // فاتورة/حركة من غير تاريخ = تُعتبر من حركات النهاردة (مش قديمة)
    if (d === t) { keepExp.push(e); return; }
    const g = byDate[d] = byDate[d] || { rev: 0, exp: 0, revenues: [], expenses: [] };
    g.exp += e.amount; g.expenses.push(e);
  });
  const dates = Object.keys(byDate);
  if (dates.length === 0) return false;
  dates.sort();
  dates.forEach(d => {
    const g = byDate[d];
    HISTORY.push({ date: d || '', rev: g.rev, exp: g.exp, net: g.rev - g.exp, revenues: g.revenues, expenses: g.expenses });
  });
  REVENUES = keepRev;
  EXPENSES = keepExp;
  sortHistory();
  return true;
}
function sortHistory() {
  HISTORY.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}
// زرار قفيل اليوم: ينقل حركات النهاردة للسجل بتاريخها ويبدأ يوم جديد نضيف
function closeDay() {
  const t = nowDateStr();
  if (REVENUES.length === 0 && EXPENSES.length === 0) { showToast('مفيش حركات النهاردة عشان تقفلها'); return; }
  if (!confirm('تقفيل يوم ' + t + ' ونقله للسجل؟\nهيبدأ يوم جديد نضيف والقديم يفضل محفوظ بالتاريخ.')) return;
  const rev = REVENUES.reduce((s, r) => s + r.amount, 0);
  const exp = EXPENSES.reduce((s, e) => s + e.amount, 0);
  HISTORY.unshift({ date: t, closedAt: nowTimeStr(), rev, exp, net: rev - exp, revenues: REVENUES.slice(), expenses: EXPENSES.slice() });
  sortHistory();
  REVENUES = [];
  EXPENSES = [];
  saveData();
  renderAccounts();
  renderDashboard();
  showToast('تم تقفيل اليوم ونقله للسجل — بدأنا يوم جديد');
}
function toggleHistDetail(idx) {
  const el = document.getElementById('histDetail_' + idx);
  if (el) el.classList.toggle('hidden');
}
// حذف سجل يوم كامل من السجل
function deleteHistory(idx) {
  const h = HISTORY[idx];
  if (!h) return;
  const d = h.date || 'سجل سابق';
  if (!confirm('حذف سجل يوم ' + d + ' نهائياً؟\nإيراد: ' + fmtMoney(h.rev) + ' | مصروف: ' + fmtMoney(h.exp) + ' | صافي: ' + fmtMoney(h.net))) return;
  HISTORY.splice(idx, 1);
  saveData();
  renderAccounts(); renderDashboard();
  showToast('تم حذف سجل اليوم من السجل');
}
// حذف حركة واحدة (إيراد/مصروف) من جوه سجل يوم
function deleteHistEntry(idx, kind, i) {
  const h = HISTORY[idx];
  if (!h) return;
  const arr = kind === 'rev' ? h.revenues : h.expenses;
  if (!arr || !arr[i]) return;
  const e = arr[i];
  if (!confirm('حذف "' + (e.desc || (kind === 'rev' ? 'إيراد' : 'مصروف')) + '" (' + fmtMoney(e.amount) + ') من سجل ' + (h.date || '') + '؟')) return;
  arr.splice(i, 1);
  h.rev = (h.revenues || []).reduce((s, r) => s + r.amount, 0);
  h.exp = (h.expenses || []).reduce((s, x) => s + x.amount, 0);
  h.net = h.rev - h.exp;
  saveData();
  renderAccounts(); renderDashboard();
  showToast('تم حذف الحركة من السجل');
}
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.items) ITEMS = data.items;
    if (data.suppliers) SUPPLIERS = data.suppliers;
    if (data.purchases) PURCHASES = data.purchases;
    if (data.movements) MOVEMENTS = data.movements;
    if (data.shop) SHOP = data.shop;
    else {
      // ترحيل قديم: ابنِ رف المحل من حركات السحب اليدوية السابقة (مش المبيعات)
      const map = {};
      const reversedIds = {};
      MOVEMENTS.forEach(m => { if (m.type === 'reversal' && m.notes && m.notes.startsWith('إلغاء الحركة #')) reversedIds[m.notes.replace('إلغاء الحركة #', '').trim()] = true; });
      MOVEMENTS.forEach(m => {
        if (m.type === 'withdrawal' && m.source !== 'sale' && !m.isReversed && !reversedIds[m.id]) {
          if (ITEMS.some(i => i.id === m.itemId)) map[m.itemId] = (map[m.itemId] || 0) + (m.qty || 0);
        }
      });
      SHOP = Object.keys(map).map(k => ({ itemId: Number(k), qty: map[k], lastDate: '', lastTime: '' }));
      if (SHOP.length) window.__shopMigrated = true;
    }
    if (data.barrels) BARRELS = data.barrels;
    if (data.revenues) REVENUES = data.revenues;
    if (data.expenses) EXPENSES = data.expenses;
    if (data.sales) SALES = data.sales;
    if (typeof data.cashReserve === 'number') cashReserve = data.cashReserve;
    if (data.reserveLog) reserveLog = data.reserveLog;
    if (data.reserveSettings) reserveSettings = data.reserveSettings;
    if (data.history) { HISTORY.length = 0; (data.history || []).forEach(h => HISTORY.push(h)); }
    if (data.counters) {
      nextMovementId = data.counters.nextMovementId || 1;
      nextSaleId = data.counters.nextSaleId || 1;
      nextSupplierId = data.counters.nextSupplierId || 1;
      nextPurchaseId = data.counters.nextPurchaseId || 1;
    }
  } catch (e) { console.error('خطأ في تحميل البيانات:', e); }
}

const FILTERS = [
  { key: 'all', label: 'الكل' },
  { key: 'available', label: 'متوفر' },
  { key: 'low', label: 'قرب يخلص' },
  { key: 'out', label: 'خلصان' },
  { key: 'stopped', label: 'متوقف' },
];

const MOVEMENT_TYPES = {
  addition: { label: 'إضافة بضاعة', inflow: true },
  withdrawal: { label: 'سحب بضاعة', inflow: false },
  adjustment: { label: 'تعديل رصيد', inflow: true },
  stocktaking: { label: 'تسوية جرد', inflow: true },
  purchase: { label: 'وارد - شراء', inflow: true },
  reversal: { label: 'إلغاء حركة', inflow: false },
};

let currentFilter = 'all';
let currentCategory = 'all';
let currentSearch = '';
let currentPeriod = 'day';
let currentMovement = 'active';
let currentAccountsTab = 'today';
let currentMovementFilter = 'all';
let currentReportPeriod = 'week';
let editingItemId = null;
let editingSupplierId = null;
let currentDetailItemId = null;
let modalMode = null;
let pinInput = '';
let pinEnabled = false;
let selectedEmoji = '🧴';
let stocktakeItemId = null;
let paymentSupplierId = null;
let purchaseLines = [];
let editingPurchaseId = null; // لوضع تعديل فاتورة شراء موجودة
let saleLines = [];
let nextSupplierId = 1;
let nextPurchaseId = 1;
let itemImageData = null;
let deferredPWAInstall = null;
let debtSupplierId = null;
let navHistory = [];
let currentScreenName = null;
let suppressHistoryPush = false;
const BACK_EXCLUDED = ['auth', 'setup', 'landing', 'pin', 'dashboard', 'inventory', 'shop', 'restock', 'accounts', 'download'];

// ===== بيانات المستخدم والمحل =====
let currentUser = null; // { name, image, loginTime }
let storeProfile = null; // { name, image, currency }
let userDataImage = null; // صورة المستخدم المؤقتة أثناء التسجيل
let storeImage = null; // صورة المحل المؤقتة أثناء الإعداد

// ===== أدوات =====
function fmtQty(q) { return q === Math.floor(q) ? q.toString() : q.toFixed(2); }
function fmtMoney(n) { const cur = (typeof storeProfile !== 'undefined' && storeProfile && storeProfile.currency) ? storeProfile.currency : 'ج.م'; const v = Math.abs(n); const s = n < 0 ? '-' : ''; return s + Math.floor(v) + ' ' + cur; }
function fmtNumber(n) { return Math.floor(n).toLocaleString('ar-EG'); }

function getItemState(item) {
  if (item.status === 'stopped') return 'stopped';
  if (item.balance <= 0) return 'out';
  if (item.balance <= item.minThreshold) return 'low';
  return 'available';
}

function getStatusBadge(state) {
  const map = {
    available: { label: 'متوفر', cls: 'badge-available', dot: 'var(--in-stock)' },
    low: { label: 'قرب يخلص', cls: 'badge-low', dot: 'var(--low-stock)' },
    out: { label: 'خلصان', cls: 'badge-out', dot: 'var(--out-stock)' },
    stopped: { label: 'متوقف', cls: 'badge-stopped', dot: 'var(--stopped)' },
  };
  const s = map[state];
  return `<div class="status-badge ${s.cls}"><span class="dot" style="background:${s.dot}"></span>${s.label}</div>`;
}

function getCategoryLabel(key) {
  const c = CATEGORIES.find(x => x.key === key);
  return c ? c.label : 'أخرى';
}
function getCategoryIcon(key) {
  const c = CATEGORIES.find(x => x.key === key);
  return c ? c.icon : '📦';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function nowDateStr() { return new Date().toISOString().slice(0,10); }
function nowTimeStr() {
  const d = new Date();
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2,'0');
  const ampm = h >= 12 ? 'م' : 'ص';
  h = h % 12 || 12;
  return h.toString().padStart(2,'0') + ':' + m + ' ' + ampm;
}

// ===== تسجيل حركة =====
function recordMovement(itemId, type, qty, source = 'manual', notes = '') {
  const item = ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const before = item.balance;
  let delta = 0;
  if (type === 'addition' || type === 'purchase') delta = qty;
  else if (type === 'withdrawal') delta = -qty;
  else if (type === 'stocktaking') delta = qty - before;
  const after = Math.max(0, before + delta);
  MOVEMENTS.unshift({
    id: nextMovementId++,
    itemId, type, qty: Math.abs(qty),
    balanceBefore: before, balanceAfter: after,
    date: nowDateStr(), time: nowTimeStr(),
    source, isReversed: false, notes,
  });
  item.balance = after;
  if (type === 'withdrawal') {
    item.withdrawalCount++;
    item.lastMovementDays = 0;
    // السحب اليدوي للبضاعة → يظهر تلقائياً على رف المحل (المبيعات مش بتتحط على الرف)
    if (source !== 'sale') shopAdd(itemId, Math.abs(qty));
  } else if (type === 'addition' || type === 'purchase') {
    item.lastMovementDays = 0;
  } else if (type === 'stocktaking') {
    item.lastMovementDays = after > 0 ? 0 : 9999;
  }
  saveData();
}

// ===== تبديل الشاشات =====
const PERSIST_SCREENS = ['dashboard','inventory','shop','restock','accounts','suppliers','purchases','reports','movements','sales','settings','itemdetail','reserve'];
function showScreen(name) {
  // حفظ تاريخ التنقل لزرار الرجوع
  if (!suppressHistoryPush && currentScreenName && currentScreenName !== name) navHistory.push(currentScreenName);
  if (navHistory.length > 30) navHistory.shift();
  suppressHistoryPush = false;
  currentScreenName = name;
  // حفظ الشاشة الحالية للـ refresh (فقط الشاشات الرئيسية)
  if (PERSIST_SCREENS.includes(name)) {
    try { localStorage.setItem('lastScreen', name); } catch(e) {}
  }
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  const el = document.getElementById('screen-' + name);
  if (el) el.classList.remove('hidden');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector(`.nav-item[data-screen="${name}"]`);
  if (navItem) navItem.classList.add('active');
  // إظهار/إخفاء زرار الرجوع
  const backBtn = document.getElementById('backBtn');
  if (backBtn) backBtn.classList.toggle('hidden', BACK_EXCLUDED.includes(name));
  // تحديث الشاشة عند عرضها
  if (name === 'dashboard') renderDashboard();
  if (name === 'inventory') renderInventory();
  if (name === 'shop') renderShop();
  if (name === 'barrels') renderBarrels();
  if (name === 'restock') renderRestock();
  if (name === 'accounts') renderAccounts();
  if (name === 'suppliers') renderSuppliers();
  if (name === 'purchases') renderPurchases();
  if (name === 'reports') renderReports();
  if (name === 'movements') renderMovementsLog();
  if (name === 'sales') renderSales();
  if (name === 'settings') renderSettings();
  if (name === 'reserve') renderReserve();
}

// زرار الرجوع للخلف
function goBack() {
  while (navHistory.length) {
    const target = navHistory.pop();
    if (target !== currentScreenName && document.getElementById('screen-' + target)) {
      suppressHistoryPush = true;
      showScreen(target);
      return;
    }
  }
  showScreen('dashboard');
}

// ===== PWA - تثبيت التطبيق =====
function installPWA() {
  if (deferredPWAInstall) {
    deferredPWAInstall.prompt();
    deferredPWAInstall.userChoice.then((choice) => {
      if (choice.outcome === 'accepted') {
        showToast('تم تثبيت التطبيق بنجاح');
      }
      deferredPWAInstall = null;
      document.getElementById('pwaInstallBtn').style.display = 'none';
    });
  } else {
    showToast('للتثبيت: من قائمة المتصفح اختر "إضافة إلى الشاشة الرئيسية"');
  }
}

// تسجيل Service Worker
let swReloaded = false;
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').then(reg => {
      // فحص تحديثات فوراً عند تحميل الصفحة
      reg.update();
      // فحص تحديثات كل 30 ثانية (للتحديثات السريعة)
      setInterval(() => reg.update().catch(() => {}), 30000);
    }).catch(() => {});
    // لما نسخة جديدة من التطبيق تتحمل، يتم تحديث الصفحة تلقائياً
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return;
      swReloaded = true;
      location.reload();
    });
  }
}

// الاستماع لحدث التثبيت
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPWAInstall = e;
  const btn = document.getElementById('pwaInstallBtn');
  if (btn) btn.style.display = 'inline-flex';
});

window.addEventListener('appinstalled', () => {
  document.getElementById('pwaInstallBtn').style.display = 'none';
  showToast('تم تثبيت التطبيق');
});

// ===== الوضع الليلي =====
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  document.getElementById('themeBtn').textContent = isDark ? '☀️' : '🌙';
  const toggle = document.getElementById('darkModeToggle');
  if (toggle) toggle.checked = isDark;
  localStorage.setItem('darkMode', isDark ? '1' : '0');
}
function loadTheme() {
  if (localStorage.getItem('darkMode') === '1') {
    document.body.classList.add('dark-mode');
    document.getElementById('themeBtn').textContent = '☀️';
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) toggle.checked = true;
  }
}

// ===== PIN =====
function togglePinLock() {
  const toggle = document.getElementById('pinToggle');
  pinEnabled = toggle.checked;
  if (pinEnabled) {
    showToast('تم تفعيل القفل - الرقم الافتراضي: 1234');
  } else {
    showToast('تم إلغاء القفل');
  }
}
function changePin() {
  const newPin = prompt('أدخل الرقم السري الجديد (4 أرقام):');
  if (newPin && /^\d{4}$/.test(newPin)) {
    localStorage.setItem('appPin', newPin);
    showToast('تم تغيير الرقم السري');
  } else if (newPin !== null) {
    showToast('يجب أن يكون 4 أرقام');
  }
}
function lockApp() {
  if (!pinEnabled) {
    showToast('القفل غير مفعّل - فعّله من الإعدادات');
    return;
  }
  pinInput = '';
  updatePinDots();
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById('screen-pin').classList.remove('hidden');
}
function updatePinDots() {
  const dots = document.querySelectorAll('.pin-dot');
  dots.forEach((d, i) => d.classList.toggle('filled', i < pinInput.length));
}
function renderPinKeypad() {
  const keys = ['1','2','3','4','5','6','7','8','9','del','0','ok'];
  document.getElementById('pinKeypad').innerHTML = keys.map(k => {
    if (k === 'del') return `<button class="pin-key delete" onclick="pinPress('del')">⌫</button>`;
    if (k === 'ok') return `<button class="pin-key delete" onclick="pinPress('ok')">✓</button>`;
    return `<button class="pin-key" onclick="pinPress('${k}')">${k}</button>`;
  }).join('');
}
function pinPress(key) {
  if (key === 'del') {
    pinInput = pinInput.slice(0, -1);
  } else if (key === 'ok') {
    checkPin();
    return;
  } else if (pinInput.length < 4) {
    pinInput += key;
  }
  updatePinDots();
  if (pinInput.length === 4) {
    setTimeout(checkPin, 200);
  }
}
function checkPin() {
  const correct = localStorage.getItem('appPin') || '1234';
  if (pinInput === correct) {
    document.getElementById('screen-pin').classList.add('hidden');
    showScreen('dashboard');
    showToast('تم فتح التطبيق');
  } else {
    showToast('رقم سري خاطئ');
    pinInput = '';
    updatePinDots();
  }
}

// ===== Dashboard =====
function renderDashboard() {
  const lowItems = ITEMS.filter(i => i.status === 'active' && i.balance > 0 && i.balance <= i.minThreshold);
  const outItems = ITEMS.filter(i => i.status === 'active' && i.balance <= 0);
  const activeItems = ITEMS.filter(i => i.status === 'active');
  const totalQty = activeItems.reduce((s, i) => s + i.balance, 0);
  const todayRev = REVENUES.reduce((s, r) => s + r.amount, 0);
  const todayExp = EXPENSES.reduce((s, e) => s + e.amount, 0);
  const net = todayRev - todayExp;

  document.getElementById('statsGrid').innerHTML = `
    <div class="stat-card stat-low"><div class="stat-icon" style="background:rgba(249,168,37,0.2)">⚠️</div><div class="stat-value">${lowItems.length}</div><div class="stat-label">أصناف ناقصة</div></div>
    <div class="stat-card stat-active"><div class="stat-icon" style="background:rgba(33,150,243,0.2)">📦</div><div class="stat-value">${activeItems.length}</div><div class="stat-label">أصناف نشطة</div></div>
    <div class="stat-card stat-qty"><div class="stat-icon" style="background:rgba(46,125,50,0.2)">🔢</div><div class="stat-value">${fmtNumber(totalQty)}</div><div class="stat-label">إجمالي الكميات</div></div>
    <div class="stat-card stat-out"><div class="stat-icon" style="background:rgba(198,40,40,0.2)">❌</div><div class="stat-value">${outItems.length}</div><div class="stat-label">خلصان</div></div>
    <div class="stat-card stat-revenue"><div class="stat-icon" style="background:rgba(46,125,50,0.2)">📈</div><div class="stat-value">${fmtNumber(todayRev)}</div><div class="stat-label">إيرادات اليوم</div></div>
    <div class="stat-card stat-expense"><div class="stat-icon" style="background:rgba(198,40,40,0.2)">📉</div><div class="stat-value">${fmtNumber(todayExp)}</div><div class="stat-label">مصروفات اليوم</div></div>
  `;

  const netCard = document.getElementById('netCard');
  netCard.classList.toggle('negative', net < 0);
  document.getElementById('netValue').textContent = fmtMoney(net);

  let alertsHtml = '';
  if (ITEMS.length === 0) {
    alertsHtml = `<div class="alert-card" style="background:var(--surface-variant);border-color:var(--border)"><div class="alert-header" style="color:var(--text-secondary)">📭 لا توجد أصناف بعد</div><div style="font-size:12px;color:var(--text-secondary)">أضف أصناف من شاشة المخزن للبدء</div></div>`;
  } else if (outItems.length === 0 && lowItems.length === 0) {
    alertsHtml = `<div class="alert-card" style="background:var(--in-stock-bg);border-color:rgba(46,125,50,0.3)"><div class="alert-header" style="color:var(--in-stock)">✅ كل الأصناف في حالة جيدة</div></div>`;
  } else {
    if (outItems.length > 0) {
      alertsHtml += `<div class="alert-card alert-out"><div class="alert-header">❌ أصناف نفدت (${outItems.length})</div><div class="alert-chips">${outItems.slice(0,8).map(i => `<span class="alert-chip" style="border-color:var(--out-stock)">${i.emoji} ${i.name} (0)</span>`).join('')}</div></div>`;
    }
    if (lowItems.length > 0) {
      alertsHtml += `<div class="alert-card alert-low"><div class="alert-header">⚠️ تحتاج إعادة طلب (${lowItems.length})</div><div class="alert-chips">${lowItems.slice(0,8).map(i => `<span class="alert-chip" style="border-color:var(--low-stock)">${i.emoji} ${i.name} (${fmtQty(i.balance)})</span>`).join('')}</div></div>`;
    }
  }
  document.getElementById('alertsSection').innerHTML = alertsHtml;

  renderSummary();
  renderMovement();
}

function setPeriod(p, btn) { currentPeriod = p; btn.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active')); btn.classList.add('active'); renderSummary(); }
function renderSummary() {
  let rev, exp;
  if (currentPeriod === 'day') { rev = REVENUES.reduce((s,r)=>s+r.amount,0); exp = EXPENSES.reduce((s,e)=>s+e.amount,0); }
  else if (currentPeriod === 'week') { rev = HISTORY.reduce((s,h)=>s+h.rev,0)+REVENUES.reduce((s,r)=>s+r.amount,0); exp = HISTORY.reduce((s,h)=>s+h.exp,0)+EXPENSES.reduce((s,e)=>s+e.amount,0); }
  else { rev = HISTORY.reduce((s,h)=>s+h.rev,0)*4+REVENUES.reduce((s,r)=>s+r.amount,0); exp = HISTORY.reduce((s,h)=>s+h.exp,0)*4+EXPENSES.reduce((s,e)=>s+e.amount,0); }
  const net = rev - exp;
  document.getElementById('summaryCard').innerHTML = `
    <div class="summary-row"><span>الإيرادات</span><span class="value" style="color:var(--revenue)">${fmtMoney(rev)}</span></div>
    <div class="summary-row"><span>المصروفات</span><span class="value" style="color:var(--expense)">${fmtMoney(exp)}</span></div>
    <div class="summary-row"><span>الصافي</span><span class="value" style="color:${net>=0?'var(--primary)':'var(--expense)'}">${fmtMoney(net)}</span></div>
  `;
}
function setMovement(m, btn) { currentMovement = m; btn.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active')); btn.classList.add('active'); renderMovement(); }
function renderMovement() {
  let items;
  if (currentMovement === 'active') {
    items = ITEMS.filter(i => i.status === 'active').sort((a,b) => b.withdrawalCount - a.withdrawalCount).slice(0, 5);
  } else {
    items = ITEMS.filter(i => i.status === 'active' && i.lastMovementDays >= 30).sort((a,b) => a.lastMovementDays - b.lastMovementDays).slice(0, 10);
  }
  let html = '';
  if (items.length === 0) {
    html = '<div class="alert-card" style="background:var(--surface)"><div style="font-size:13px;color:var(--text-secondary)">لا توجد بيانات</div></div>';
  } else {
    items.forEach(i => {
      const icon = currentMovement === 'active' ? '🔥' : '⏸️';
      const color = currentMovement === 'active' ? 'var(--low-stock)' : 'var(--stopped)';
      const sub = currentMovement === 'active' ? `عدد مرات السحب: ${i.withdrawalCount}` : `راكد منذ: ${i.lastMovementDays >= 9999 ? 'بدون حركة' : i.lastMovementDays + ' يوم'}`;
      const badgeCls = currentMovement === 'active' ? 'badge-available' : 'badge-low';
      const badgeText = currentMovement === 'active' ? 'متوفر' : 'قرب يخلص';
      html += `<div class="movement-item"><div class="movement-icon" style="background:${color}22;color:${color}">${icon}</div><div class="movement-info"><div class="movement-name">${i.emoji} ${i.name}</div><div class="movement-sub">${sub}</div></div><div class="movement-badge ${badgeCls}">${badgeText}</div></div>`;
    });
  }
  document.getElementById('movementSection').innerHTML = html;
}

// ===== المخزن =====
function renderFilters() {
  document.getElementById('filterChips').innerHTML = FILTERS.map(f => `<button class="chip ${f.key===currentFilter?'active':''}" onclick="setFilter('${f.key}')">${f.label}</button>`).join('');
  document.getElementById('categoryChips').innerHTML = CATEGORIES.map(c => `<button class="chip ${c.key===currentCategory?'active':''}" onclick="setCategory('${c.key}')">${c.icon} ${c.label}</button>`).join('');
}
function setFilter(f) { currentFilter = f; renderFilters(); renderInventory(); }
function setCategory(c) { currentCategory = c; renderFilters(); renderInventory(); }

function renderInventory() {
  let items = ITEMS.slice();
  if (currentSearch) items = items.filter(i => i.name.toLowerCase().includes(currentSearch.toLowerCase()));
  if (currentCategory !== 'all') items = items.filter(i => i.category === currentCategory);
  if (currentFilter !== 'all') {
    items = items.filter(i => {
      const state = getItemState(i);
      if (currentFilter === 'available') return state === 'available';
      if (currentFilter === 'low') return state === 'low';
      if (currentFilter === 'out') return state === 'out';
      if (currentFilter === 'stopped') return state === 'stopped';
    });
  }
  const sortBy = document.getElementById('sortSelect').value;
  items.sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name, 'ar');
    if (sortBy === 'balance-desc') return b.balance - a.balance;
    if (sortBy === 'balance-asc') return a.balance - b.balance;
    if (sortBy === 'movement') return b.withdrawalCount - a.withdrawalCount;
    if (sortBy === 'recent') return a.lastMovementDays - b.lastMovementDays;
    return 0;
  });

  let html = '';
  if (items.length === 0) {
    html = '<div style="text-align:center;padding:40px;color:var(--text-hint)"><div style="font-size:48px;margin-bottom:12px">📭</div>لا توجد أصناف</div>';
  } else {
    items.forEach(i => {
      const state = getItemState(i);
      const cls = 'item-' + state;
      const canSub = i.status === 'active' && i.balance > 0;
      const canAdd = i.status === 'active';
      html += `<div class="item-card ${cls}">
        <div class="item-header">
          <div class="item-name">${i.name}</div>
          <div style="display:flex;align-items:center">${getStatusBadge(state)}<button class="edit-icon-btn" onclick="openEditItem(${i.id})">✎</button></div>
        </div>
        <div class="item-img-row">
          ${i.image ? `<img class="item-img-preview clickable" src="${i.image}" alt="" onclick="openImgZoom(${i.id})">` : `<div class="item-emoji">${i.emoji}</div>`}
          <div class="item-main-info">
            <div class="item-balance-row"><span class="item-balance">${fmtQty(i.balance)}</span><span class="item-unit">${i.unit}</span></div>
            <div class="item-min">الحد الأدنى: ${fmtQty(i.minThreshold)} ${i.unit}${i.costPrice>0?' | تكلفة: '+i.costPrice+' ج.م':''} | ${getCategoryIcon(i.category)} ${getCategoryLabel(i.category)}</div>
            ${shopHasItem(i.id) ? `<div class="item-shop-hint">🏪 متوفر على رف المحل: ${fmtQty(shopQtyOf(i.id))} ${i.unit}</div>` : ''}
          </div>
        </div>
        <div class="item-actions">
          <button class="action-btn sub" ${canSub?'':'disabled'} onclick="adjustItem(${i.id},-1)">➖ سحب</button>
          <button class="action-btn qty" ${canAdd?'':'disabled'} onclick="adjustItemCustom(${i.id})">🔢 كمية</button>
          <button class="action-btn add" ${canAdd?'':'disabled'} onclick="adjustItem(${i.id},1)">➕ إضافة</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:6px">
          <button class="supplier-btn" onclick="openItemDetail(${i.id})">📜 سجل الحركة</button>
          <button class="supplier-btn" onclick="openStocktake(${i.id})">⚖️ تسوية جرد</button>
        </div>
      </div>`;
    });
  }
  document.getElementById('inventoryList').innerHTML = html;
}

function adjustItem(id, delta) {
  const item = ITEMS.find(i => i.id === id);
  if (!item) return;
  const newBalance = item.balance + delta;
  if (newBalance < 0) { showToast('لا يمكن خصم كمية أكبر من المتاح'); return; }
  recordMovement(id, delta > 0 ? 'addition' : 'withdrawal', Math.abs(delta), 'manual');
  showToast(`${delta > 0 ? 'تمت الإضافة' : 'تم السحب'}: ${item.name}`);
  saveData();
  renderInventory(); renderDashboard(); renderRestock();
}
function adjustItemCustom(id) {
  const item = ITEMS.find(i => i.id === id);
  if (!item) return;
  const qty = prompt(`كمية لـ ${item.name}\n(موجب للإضافة، سالب للسحب):`, '5');
  if (qty === null) return;
  const n = parseFloat(qty);
  if (isNaN(n) || n === 0) { showToast('قيمة غير صحيحة'); return; }
  adjustItem(id, n > 0 ? n : n);
}

// ===== صفحة المحل — كل اللي بيتسحب من المخزن بيظهر هنا على رف المحل =====
function shopAdd(itemId, qty) {
  if (!qty || qty <= 0) return;
  let e = SHOP.find(s => s.itemId === itemId);
  if (!e) { e = { itemId: itemId, qty: 0, lastDate: '', lastTime: '' }; SHOP.push(e); }
  e.qty += qty;
  e.lastDate = nowDateStr();
  e.lastTime = nowTimeStr();
}
function shopRemove(itemId, qty) {
  const e = SHOP.find(s => s.itemId === itemId);
  if (!e) return;
  e.qty = Math.max(0, e.qty - (qty || 0));
  if (e.qty === 0) SHOP = SHOP.filter(s => s.itemId !== itemId);
}
function shopQtyOf(itemId) {
  const e = SHOP.find(s => s.itemId === itemId);
  return e ? e.qty : 0;
}
function shopHasItem(itemId) {
  return SHOP.some(s => s.itemId === itemId && s.qty > 0);
}

function renderShop() {
  const list = SHOP.filter(s => ITEMS.some(i => i.id === s.itemId));
  const totalQty = list.reduce((a, s) => a + s.qty, 0);
  const summary = document.getElementById('shopSummary');
  if (summary) summary.innerHTML = `
    <div class="shop-sum-card">
      <div class="shop-sum-cell"><div class="shop-sum-icon">🏷</div><div class="shop-sum-num">${list.length}</div><div class="shop-sum-label">أصناف على الرف</div></div>
      <div class="shop-sum-cell"><div class="shop-sum-icon">📦</div><div class="shop-sum-num">${fmtQty(totalQty)}</div><div class="shop-sum-label">إجمالي الكميات</div></div>
      <div class="shop-sum-cell"><div class="shop-sum-icon">🏪</div><div class="shop-sum-num">${ITEMS.length}</div><div class="shop-sum-label">أصناف المخزن</div></div>
    </div>`;
  // زرار الدخول لصفحة البراميل
  const entry = document.getElementById('barrelsEntry');
  if (entry) {
    const tb = BARRELS.reduce((a, b) => a + (b.qty || 0), 0);
    entry.innerHTML = `<button class="barrel-entry-card" onclick="showScreen('barrels')">
      <div class="barrel-entry-right">
        <div class="barrel-entry-icon">🛢</div>
        <div class="barrel-entry-txt">
          <div class="barrel-entry-title">البراميل</div>
          <div class="barrel-entry-sub">${BARRELS.length ? BARRELS.length + ' برميل — إجمالي الكمية: ' + fmtQty(tb) : 'لسه مفيش براميل — دوس هنا وأضف أول برميل'}</div>
        </div>
      </div>
      <span class="barrel-entry-arrow">‹</span>
    </button>`;
  }
  const wrap = document.getElementById('shopList');
  if (!wrap) return;
  if (list.length === 0) {
    wrap.innerHTML = '<div class="shop-empty"><div style="font-size:52px;margin-bottom:12px">🏪</div>رف المحل فاضي دلوقتي<br><span style="font-size:13px">لما تسحب أي كمية من المخزن (➖ سحب) هتظهر هنا تلقائياً</span></div>';
  } else {
  // ترتيب: آخر سحب الأول
  list.sort((a, b) => {
    const da = (a.lastDate || '') + ' ' + (a.lastTime || '');
    const db = (b.lastDate || '') + ' ' + (b.lastTime || '');
    if (da !== db) return db.localeCompare(da);
    return a.itemId - b.itemId;
  });
  let html = '';
  list.forEach(s => {
    const item = ITEMS.find(i => i.id === s.itemId);
    if (!item) return;
    html += `<div class="shop-card">
      <div class="shop-card-head">
        ${item.image
          ? `<img class="shop-item-img" src="${item.image}" onclick="openImgZoom(${item.id})" alt="">`
          : `<div class="shop-item-emoji">${item.emoji}</div>`}
        <div class="shop-card-info">
          <div class="shop-item-name">${item.name}</div>
          <div class="shop-item-cat">${getCategoryIcon(item.category)} ${getCategoryLabel(item.category)}</div>
          <div class="shop-item-warehouse">📦 رصيد المخزن: ${fmtQty(item.balance)} ${item.unit}</div>
        </div>
        <div class="shop-qty-box">
          <div class="shop-qty">${fmtQty(s.qty)}</div>
          <div class="shop-qty-unit">${item.unit} على الرف</div>
        </div>
      </div>
      ${s.lastDate ? `<div class="shop-card-time">آخر سحب: 📅 ${s.lastDate}${s.lastTime ? ' — 🕐 ' + s.lastTime : ''}</div>` : ''}
      <div class="shop-card-actions">
        <button class="action-btn sub" onclick="shopSell(${item.id})">🛒 بيع من المحل</button>
        <button class="action-btn add" onclick="shopReturn(${item.id})">↩ رجّع للمخزن</button>
      </div>
      <div style="display:flex;gap:6px;margin-top:6px">
        <button class="supplier-btn" onclick="shopEditQty(${item.id})">✎ تعديل الكمية</button>
        <button class="supplier-btn" onclick="shopDeleteEntry(${item.id})">🗑 حذف</button>
      </div>
    </div>`;
  });
  wrap.innerHTML = html;
  }
}

// ===== صفحة البراميل المستقلة =====
function renderBarrels() {
  const sum = document.getElementById('barrelsSummary');
  if (sum) {
    const totalBarrelQty = BARRELS.reduce((a, b) => a + (b.qty || 0), 0);
    sum.innerHTML = `
      <div class="shop-sum-card barrel-sum">
        <div class="shop-sum-cell"><div class="shop-sum-icon">🛢</div><div class="shop-sum-num">${BARRELS.length}</div><div class="shop-sum-label">عدد البراميل</div></div>
        <div class="shop-sum-cell"><div class="shop-sum-icon">📦</div><div class="shop-sum-num">${fmtQty(totalBarrelQty)}</div><div class="shop-sum-label">إجمالي الكميات</div></div>
      </div>`;
  }
  const wrap = document.getElementById('barrelsList');
  if (!wrap) return;
  if (BARRELS.length === 0) {
    wrap.innerHTML = '<div class="shop-empty"><div style="font-size:52px;margin-bottom:12px">🛢</div>لسه مفيش براميل<br><span style="font-size:13px">دوس زرار ➕ اللي تحت وأضف أول برميل</span></div>';
    return;
  }
  // ترتيب: آخر تزويد الأول
  let bhtml = '';
  BARRELS.slice().sort((a, b) => {
    const da = (a.lastDate || '') + ' ' + (a.lastTime || '');
    const db = (b.lastDate || '') + ' ' + (b.lastTime || '');
    if (da !== db) return db.localeCompare(da);
    return b.id - a.id;
  }).forEach(b => {
    bhtml += `<div class="shop-card barrel-card">
      <div class="shop-card-head">
        <div class="barrel-icon">🛢</div>
        <div class="shop-card-info">
          <div class="shop-item-name">${b.name}</div>
          ${b.unit ? `<div class="shop-item-cat">الوحدة: ${b.unit}</div>` : ''}
          ${b.created ? `<div class="shop-item-cat">أُضيف: ${b.created}</div>` : ''}
        </div>
        <div class="shop-qty-box">
          <div class="shop-qty">${fmtQty(b.qty)}</div>
          <div class="shop-qty-unit">${b.unit || 'كمية'} موجودة</div>
        </div>
      </div>
      ${b.lastDate ? `<div class="shop-card-time">آخر تزويد: 📅 ${b.lastDate}${b.lastTime ? ' — 🕐 ' + b.lastTime : ''}</div>` : ''}
      <div class="shop-card-actions">
        <button class="action-btn add" onclick="openBarrelModal(${b.id},'refill')">➕ تزويد</button>
        <button class="action-btn qty" onclick="openBarrelModal(${b.id},'edit')">✎ تعديل</button>
        <button class="action-btn sub" onclick="barrelDelete(${b.id})">🗑 حذف</button>
      </div>
    </div>`;
  });
  wrap.innerHTML = bhtml;
}

function shopSell(id) {
  const e = SHOP.find(s => s.itemId === id);
  const item = ITEMS.find(i => i.id === id);
  if (!e || !item) return;
  const q = prompt('كمية البيع من المحل لـ ' + item.name + '\n(المتاح على الرف: ' + fmtQty(e.qty) + ' ' + item.unit + '):', '1');
  if (q === null) return;
  const n = parseFloat(q);
  if (isNaN(n) || n <= 0) { showToast('قيمة غير صحيحة'); return; }
  if (n > e.qty) { showToast('الكمية أكبر من الموجود على الرف'); return; }
  shopRemove(id, n);
  showToast('تم بيع ' + fmtQty(n) + ' ' + item.unit + ' من المحل');
  saveData();
  renderShop(); renderDashboard();
}

function shopReturn(id) {
  const e = SHOP.find(s => s.itemId === id);
  const item = ITEMS.find(i => i.id === id);
  if (!e || !item) return;
  const q = prompt('كمية الرجوع للمخزن من ' + item.name + '\n(المتاح على الرف: ' + fmtQty(e.qty) + ' ' + item.unit + '):', '1');
  if (q === null) return;
  const n = parseFloat(q);
  if (isNaN(n) || n <= 0) { showToast('قيمة غير صحيحة'); return; }
  if (n > e.qty) { showToast('الكمية أكبر من الموجود على الرف'); return; }
  recordMovement(id, 'addition', n, 'shop-return', 'رجوع من المحل');
  shopRemove(id, n);
  showToast('رجعت ' + fmtQty(n) + ' ' + item.unit + ' للمخزن');
  saveData();
  renderShop(); renderInventory(); renderDashboard(); renderRestock();
}

function shopEditQty(id) {
  const e = SHOP.find(s => s.itemId === id);
  const item = ITEMS.find(i => i.id === id);
  if (!e || !item) return;
  const q = prompt('تعديل كمية ' + item.name + ' على رف المحل:', e.qty);
  if (q === null) return;
  const n = parseFloat(q);
  if (isNaN(n) || n < 0) { showToast('قيمة غير صحيحة'); return; }
  if (n === 0) { SHOP = SHOP.filter(s => s.itemId !== id); }
  else e.qty = n;
  showToast('تم تعديل الكمية');
  saveData();
  renderShop();
}

function shopDeleteEntry(id) {
  const item = ITEMS.find(i => i.id === id);
  if (!item) return;
  if (!confirm('حذف ' + item.name + ' من صفحة المحل؟\n(الكمية مش هترجع للمخزن)')) return;
  SHOP = SHOP.filter(s => s.itemId !== id);
  showToast('تم الحذف من المحل');
  saveData();
  renderShop();
}

// ===== البراميل — قايمة في صفحة المحل بتحكم كامل (تزويد / تعديل / حذف) =====
let editingBarrelId = null;
let barrelMode = 'add'; // add | edit | refill

function openBarrelModal(id, mode) {
  editingBarrelId = id || null;
  barrelMode = mode || 'add';
  const title = document.getElementById('barrelModalTitle');
  const nameWrap = document.getElementById('barrelNameWrap');
  const unitWrap = document.getElementById('barrelUnitWrap');
  const qtyLabel = document.getElementById('barrelQtyLabel');
  const b = editingBarrelId ? BARRELS.find(x => x.id === editingBarrelId) : null;
  if (barrelMode === 'add') {
    title.textContent = '🛢 برميل جديد';
    nameWrap.style.display = 'block'; unitWrap.style.display = 'block';
    qtyLabel.textContent = 'الكمية الحالية';
    document.getElementById('barrelName').value = '';
    document.getElementById('barrelQty').value = '';
    document.getElementById('barrelUnit').value = '';
  } else if (barrelMode === 'edit') {
    if (!b) return;
    title.textContent = '✎ تعديل برميل: ' + b.name;
    nameWrap.style.display = 'block'; unitWrap.style.display = 'block';
    qtyLabel.textContent = 'الكمية';
    document.getElementById('barrelName').value = b.name;
    document.getElementById('barrelQty').value = b.qty;
    document.getElementById('barrelUnit').value = b.unit || '';
  } else {
    // تزويد برميل — كمية بس
    if (!b) return;
    title.textContent = '➕ تزويد برميل: ' + b.name + ' (الموجود: ' + fmtQty(b.qty) + ' ' + (b.unit || '') + ')';
    nameWrap.style.display = 'none'; unitWrap.style.display = 'none';
    qtyLabel.textContent = 'الكمية المضافة';
    document.getElementById('barrelQty').value = '';
  }
  document.getElementById('barrelModalOverlay').classList.remove('hidden');
  setTimeout(() => { try { document.getElementById(barrelMode === 'refill' ? 'barrelQty' : 'barrelName').focus(); } catch (e) {} }, 100);
}
function closeBarrelModal() {
  document.getElementById('barrelModalOverlay').classList.add('hidden');
  editingBarrelId = null;
}
function confirmBarrel() {
  const name = (document.getElementById('barrelName').value || '').trim();
  const qty = parseFloat(document.getElementById('barrelQty').value);
  const unit = (document.getElementById('barrelUnit').value || '').trim();
  if (barrelMode === 'add' || barrelMode === 'edit') {
    if (!name) { showToast('أدخل اسم البرميل'); return; }
    if (isNaN(qty) || qty < 0) { showToast('أدخل كمية صحيحة'); return; }
  } else {
    if (isNaN(qty) || qty <= 0) { showToast('أدخل كمية صحيحة'); return; }
  }
  if (barrelMode === 'add') {
    BARRELS.push({ id: Date.now(), name: name, qty: qty, unit: unit, lastDate: nowDateStr(), lastTime: nowTimeStr(), created: nowDateStr() });
    showToast('تمت إضافة البرميل: ' + name);
  } else if (barrelMode === 'edit') {
    const b = BARRELS.find(x => x.id === editingBarrelId);
    if (!b) { closeBarrelModal(); return; }
    b.name = name; b.qty = qty; b.unit = unit;
    showToast('تم تعديل البرميل');
  } else {
    const b = BARRELS.find(x => x.id === editingBarrelId);
    if (!b) { closeBarrelModal(); return; }
    b.qty += qty;
    b.lastDate = nowDateStr();
    b.lastTime = nowTimeStr();
    showToast('تم تزويد ' + b.name + ': ' + fmtQty(qty) + ' ' + (b.unit || '') + ' — الموجود دلوقتي: ' + fmtQty(b.qty));
  }
  saveData();
  closeBarrelModal();
  renderBarrels();
}
function barrelDelete(id) {
  const b = BARRELS.find(x => x.id === id);
  if (!b) return;
  if (!confirm('حذف برميل: ' + b.name + '؟')) return;
  BARRELS = BARRELS.filter(x => x.id !== id);
  showToast('تم حذف البرميل');
  saveData();
  renderBarrels();
}

// ===== تكبير صورة الصنف على الشاشة =====
async function openImgZoom(itemId) {
  const item = ITEMS.find(i => i.id === itemId);
  if (!item) return;
  let src = item.image || '';
  if (!src) { try { src = (await idbGet('item_' + itemId)) || ''; } catch (e) { src = ''; } }
  if (!src) { showToast('الصنف ده معندوش صورة'); return; }
  const el = document.getElementById('imgZoomOverlay');
  if (!el) return;
  document.getElementById('imgZoomImg').src = src;
  el.classList.remove('hidden');
}
function closeImgZoom() {
  const el = document.getElementById('imgZoomOverlay');
  if (el) el.classList.add('hidden');
  const img = document.getElementById('imgZoomImg');
  if (img) img.src = '';
}
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') closeImgZoom(); });

// ===== تفاصيل الصنف =====
function openItemDetail(id) {
  currentDetailItemId = id;
  const item = ITEMS.find(i => i.id === id);
  if (!item) return;
  const state = getItemState(item);
  const itemMovements = MOVEMENTS.filter(m => m.itemId === id);
  let html = `
    <div class="detail-header">
      <div class="detail-emoji">${item.emoji}</div>
      <div class="detail-name">${item.name}</div>
      <div style="text-align:center;margin-top:8px">${getStatusBadge(state)}</div>
      <div class="detail-balance-row">
        <span class="detail-balance" style="color:var(--${state==='available'?'in-stock':state==='low'?'low-stock':state==='out'?'out-stock':'stopped'})">${fmtQty(item.balance)}</span>
        <span class="detail-unit">${item.unit}</span>
      </div>
      ${item.isLowStock || item.isOutOfStock ? '' : ''}
    </div>
    <div class="detail-grid">
      <div class="detail-cell"><div class="detail-cell-label">التصنيف</div><div class="detail-cell-value">${getCategoryIcon(item.category)} ${getCategoryLabel(item.category)}</div></div>
      <div class="detail-cell"><div class="detail-cell-label">الوحدة</div><div class="detail-cell-value">${item.unit}</div></div>
      <div class="detail-cell"><div class="detail-cell-label">الحد الأدنى</div><div class="detail-cell-value">${fmtQty(item.minThreshold)} ${item.unit}</div></div>
      <div class="detail-cell"><div class="detail-cell-label">الكمية المستهدفة</div><div class="detail-cell-value">${fmtQty(item.targetQty)} ${item.unit}</div></div>
      <div class="detail-cell"><div class="detail-cell-label">سعر التكلفة</div><div class="detail-cell-value">${fmtMoney(item.costPrice)}</div></div>
      <div class="detail-cell"><div class="detail-cell-label">عدد مرات السحب</div><div class="detail-cell-value">${item.withdrawalCount}</div></div>
    </div>
    <div class="detail-actions">
      <button class="action-btn add" ${item.status==='active'?'':'disabled'} onclick="adjustItem(${item.id},1);openItemDetail(${item.id})">➕ إضافة</button>
      <button class="action-btn sub" ${item.status==='active'&&item.balance>0?'':'disabled'} onclick="adjustItem(${item.id},-1);openItemDetail(${item.id})">➖ سحب</button>
      <button class="action-btn qty" onclick="openStocktake(${item.id})">⚖️ تسوية</button>
    </div>
    <div class="section-title">سجل حركة هذا الصنف (${itemMovements.length})</div>
    <div id="itemMovementsList">${itemMovements.length === 0 ? '<div class="alert-card" style="background:var(--surface)">لا توجد حركات بعد</div>' : itemMovements.slice(0,20).map(m => renderMovementLogItem(m)).join('')}</div>
  `;
  document.getElementById('itemDetailBody').innerHTML = html;
  showScreen('itemdetail');
}

// ===== Modal الصنف =====
function renderEmojiPicker() {
  document.getElementById('emojiPicker').innerHTML = EMOJI_OPTIONS.map(e => `<button class="emoji-option ${e===selectedEmoji?'selected':''}" onclick="selectEmoji('${e}')">${e}</button>`).join('');
}
function selectEmoji(e) { selectedEmoji = e; renderEmojiPicker(); }

// ===== قوالب أصناف جاهزة =====
function renderTemplates() {
  const grid = document.getElementById('templatesGrid');
  if (!grid) return;
  grid.innerHTML = ITEM_TEMPLATES.map((t, idx) =>
    `<button type="button" class="template-btn" onclick="useTemplate(${idx})">${t.emoji} ${t.name}</button>`
  ).join('');
}

function useTemplate(idx) {
  const t = ITEM_TEMPLATES[idx];
  if (!t) return;
  selectedEmoji = t.emoji;
  document.getElementById('itemName').value = t.name;
  renderEmojiPicker();
  renderCategorySelect();
  const catSelect = document.getElementById('itemCategory');
  if (catSelect) catSelect.value = t.category;
  showToast('تم اختيار: ' + t.name);
}

// ===== ضغط الصور تلقائياً =====
// كاميرا الموبايل بتطلع صور 4-12 ميجا — نضغطها داخل التطبيق بدل رفضها
// تصغير لـ 1280 بكسل + ضغط JPEG بجودة 82% = صورة واضحة بحجم صغير يخزن بأمان
function compressImageFile(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    // الصور الصغيرة أصلاً تُستخدم زي ما هي (نحافظ على شفافية PNG)
    if (file.size < 150 * 1024) { callback(e.target.result); return; }
    const img = new Image();
    img.onload = () => {
      try {
        const MAX = 1280;
        let w = img.width, h = img.height;
        if (w > MAX || h > MAX) {
          const scale = Math.min(MAX / w, MAX / h);
          w = Math.max(1, Math.round(w * scale));
          h = Math.max(1, Math.round(h * scale));
        }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        callback(canvas.toDataURL('image/jpeg', 0.82));
      } catch (err) {
        callback(e.target.result); // فشل الضغط → نستخدم الصورة الأصلية
      }
    };
    img.onerror = () => callback(e.target.result);
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// ===== رفع صورة المنتج =====
function handleItemImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('اختر ملف صورة'); return; }
  compressImageFile(file, (dataUrl) => {
    if (dataUrl.length > 2.8 * 1024 * 1024) { showToast('الصورة كبيرة جداً — جرّب صورة أصغر'); return; }
    itemImageData = dataUrl;
    const img = document.getElementById('itemImageImg');
    img.src = itemImageData;
    img.style.display = 'block';
    document.getElementById('itemImagePlaceholder').style.display = 'none';
    document.getElementById('removeImageBtn').style.display = 'block';
    showToast('تم تجهيز الصورة');
  });
}

function removeItemImage() {
  itemImageData = null;
  const img = document.getElementById('itemImageImg');
  img.src = '';
  img.style.display = 'none';
  document.getElementById('itemImagePlaceholder').style.display = 'block';
  document.getElementById('removeImageBtn').style.display = 'none';
  // إعادة تعيين حقل الملف
  document.getElementById('itemImageInput').value = '';
}

function resetItemImageUI() {
  itemImageData = null;
  const img = document.getElementById('itemImageImg');
  if (img) { img.src = ''; img.style.display = 'none'; }
  const ph = document.getElementById('itemImagePlaceholder');
  if (ph) ph.style.display = 'block';
  const rmBtn = document.getElementById('removeImageBtn');
  if (rmBtn) rmBtn.style.display = 'none';
  const input = document.getElementById('itemImageInput');
  if (input) input.value = '';
}

function renderCategorySelect() {
  const select = document.getElementById('itemCategory');
  if (!select) return;
  select.innerHTML = CATEGORIES.filter(c => c.key !== 'all').map(c => `<option value="${c.key}">${c.icon} ${c.label}</option>`).join('');
}

function openAddItem() {
  editingItemId = null;
  selectedEmoji = '🧴';
  document.getElementById('itemModalTitle').textContent = 'إضافة صنف جديد';
  document.getElementById('itemName').value = '';
  document.getElementById('itemBalance').value = '0';
  document.getElementById('itemMin').value = '2';
  document.getElementById('itemTarget').value = '10';
  document.getElementById('itemCost').value = '0';
  document.getElementById('itemStatus').value = 'active';
  document.getElementById('itemNotes').value = '';
  resetItemImageUI();
  renderEmojiPicker(); renderCategorySelect(); renderTemplates();
  document.getElementById('itemCategory').value = 'other';
  document.getElementById('itemModalOverlay').classList.remove('hidden');
  setTimeout(() => document.getElementById('itemName').focus(), 100);
}

function openEditItem(id) {
  const item = ITEMS.find(i => i.id === id);
  if (!item) return;
  editingItemId = id;
  selectedEmoji = item.emoji;
  document.getElementById('itemModalTitle').textContent = 'تعديل صنف: ' + item.name;
  document.getElementById('itemName').value = item.name;
  document.getElementById('itemBalance').value = item.balance;
  document.getElementById('itemMin').value = item.minThreshold;
  document.getElementById('itemTarget').value = item.targetQty;
  document.getElementById('itemCost').value = item.costPrice;
  document.getElementById('itemStatus').value = item.status;
  document.getElementById('itemNotes').value = item.notes || '';
  renderEmojiPicker(); renderCategorySelect(); renderTemplates();
  document.getElementById('itemCategory').value = item.category;
  // عرض الصورة إن وجدت
  if (item.image) {
    itemImageData = item.image;
    const img = document.getElementById('itemImageImg');
    img.src = item.image;
    img.style.display = 'block';
    document.getElementById('itemImagePlaceholder').style.display = 'none';
    document.getElementById('removeImageBtn').style.display = 'block';
  } else {
    resetItemImageUI();
  }
  document.getElementById('itemModalOverlay').classList.remove('hidden');
  // إظهار زر الحذف عند التعديل
  document.getElementById('deleteItemBtn').style.display = 'block';
}

function closeItemModal() { document.getElementById('itemModalOverlay').classList.add('hidden'); editingItemId = null; document.getElementById('deleteItemBtn').style.display = 'none'; }

// حذف صنف نهائياً
function deleteItemFromModal() {
  if (editingItemId === null) { showToast('لا يوجد صنف محدد'); return; }
  const item = ITEMS.find(i => i.id === editingItemId);
  if (!item) return;
  if (!confirm('⚠ هل تريد حذف الصنف: ' + item.name + ' نهائياً؟\nسيتم حذف كل بياناته وحركاته.')) return;
  // حذف الصنف
  ITEMS = ITEMS.filter(i => i.id !== editingItemId);
  // حذف صورته من مخزن الصور
  idbDelete('item_' + editingItemId);
  // حذف صورتها من السحابة كمان
  cloudQueueImageDelete('item_' + editingItemId);
  // حذف حركاته
  MOVEMENTS = MOVEMENTS.filter(m => m.itemId !== editingItemId);
  // حذفه من رف المحل
  SHOP = SHOP.filter(s => s.itemId !== editingItemId);
  // حذف من المبيعات
  SALES = SALES.filter(s => s.itemId !== editingItemId);
  // حذف من بنود المشتريات
  PURCHASES.forEach(p => { p.lines = p.lines.filter(l => l.itemId !== editingItemId); });
  showToast('تم حذف الصنف: ' + item.name);
  closeItemModal();
  saveData();
  renderInventory(); renderDashboard(); renderRestock(); renderAccounts(); renderSales();
}

// حذف مورد نهائياً
function deleteSupplierFromModal() {
  if (editingSupplierId === null) { showToast('لا يوجد مورد محدد'); return; }
  const supplier = SUPPLIERS.find(s => s.id === editingSupplierId);
  if (!supplier) return;
  if (!confirm('⚠ هل تريد حذف المورد: ' + supplier.name + ' نهائياً؟\nسيتم حذف كل بياناته وفواتيره.')) return;
  // حذف المورد
  SUPPLIERS = SUPPLIERS.filter(s => s.id !== editingSupplierId);
  // حذف فواتيره
  PURCHASES = PURCHASES.filter(p => p.supplierId !== editingSupplierId);
  showToast('تم حذف المورد: ' + supplier.name);
  closeSupplierModal();
  saveData();
  renderSuppliers();
}

async function saveItemFromModal() {
  const name = document.getElementById('itemName').value.trim();
  const category = document.getElementById('itemCategory').value;
  const unit = document.getElementById('itemUnit').value;
  const balance = parseFloat(document.getElementById('itemBalance').value) || 0;
  const minThreshold = parseFloat(document.getElementById('itemMin').value) || 0;
  const targetQty = parseFloat(document.getElementById('itemTarget').value) || 0;
  const costPrice = parseFloat(document.getElementById('itemCost').value) || 0;
  const status = document.getElementById('itemStatus').value;
  const notes = document.getElementById('itemNotes').value.trim();
  if (!name) { showToast('أدخل اسم الصنف'); return; }

  if (editingItemId === null) {
    const newId = Math.max(0, ...ITEMS.map(i => i.id)) + 1;
    ITEMS.push({ id: newId, name, emoji: selectedEmoji, image: itemImageData, hasImage: !!itemImageData, category, unit, balance, minThreshold, targetQty, status, withdrawalCount: 0, lastMovementDays: balance > 0 ? 0 : 9999, costPrice, notes });
    if (itemImageData) {
      try { await idbPut('item_' + newId, itemImageData); cloudQueueImage('item_' + newId, itemImageData); } catch (e) { showToast('تحذير: الصورة ما اتحفظتش نهائي'); }
    }
    if (balance > 0) recordMovement(newId, 'stocktaking', balance, 'manual', 'رصيد افتتاحي');
    showToast('تمت إضافة الصنف: ' + name);
  } else {
    const item = ITEMS.find(i => i.id === editingItemId);
    if (item) {
      const oldName = item.name;
      item.name = name; item.emoji = selectedEmoji; item.category = category;
      item.unit = unit; item.minThreshold = minThreshold; item.targetQty = targetQty;
      item.costPrice = costPrice; item.status = status; item.notes = notes;
      item.image = itemImageData;
      if (itemImageData) {
        try { await idbPut('item_' + item.id, itemImageData); item.hasImage = true; cloudQueueImage('item_' + item.id, itemImageData); } catch (e) { showToast('تحذير: الصورة ما اتحفظتش نهائي'); }
      } else if (item.hasImage) {
        item.hasImage = false;
        idbDelete('item_' + item.id);
        cloudQueueImageDelete('item_' + item.id);
      }
      if (item.balance !== balance) {
        recordMovement(item.id, 'stocktaking', balance, 'adjustment', 'تعديل من شاشة الصنف');
      }
      showToast('تم تحديث الصنف: ' + oldName + ' → ' + name);
    }
  }
  saveData();
  closeItemModal();
  renderInventory(); renderDashboard(); renderRestock();
}

// ===== تسوية جرد =====
function openStocktake(id) {
  const item = ITEMS.find(i => i.id === id);
  if (!item) return;
  stocktakeItemId = id;
  document.getElementById('stocktakeTitle').textContent = 'تسوية جرد: ' + item.name;
  document.getElementById('stocktakeInfo').textContent = `الرصيد الحالي المسجّل: ${fmtQty(item.balance)} ${item.unit}`;
  document.getElementById('stocktakeQty').value = item.balance;
  document.getElementById('stocktakeReason').value = '';
  document.getElementById('stocktakeModalOverlay').classList.remove('hidden');
}
function closeStocktakeModal() { document.getElementById('stocktakeModalOverlay').classList.add('hidden'); stocktakeItemId = null; }
function confirmStocktake() {
  const item = ITEMS.find(i => i.id === stocktakeItemId);
  if (!item) return;
  const newQty = parseFloat(document.getElementById('stocktakeQty').value);
  const reason = document.getElementById('stocktakeReason').value.trim();
  if (isNaN(newQty) || newQty < 0) { showToast('قيمة غير صحيحة'); return; }
  if (newQty === item.balance) { showToast('الرصيد لم يتغير'); closeStocktakeModal(); return; }
  recordMovement(item.id, 'stocktaking', newQty, 'stocktaking', reason || 'تسوية جرد');
  showToast('تمت التسوية: ' + fmtQty(item.balance) + ' ' + item.unit);
  closeStocktakeModal();
  saveData();
  renderInventory(); renderDashboard(); renderRestock();
  if (currentDetailItemId === item.id) openItemDetail(item.id);
}

// ===== المطلوب =====
function renderRestock() {
  const items = ITEMS.filter(i => i.status === 'active' && i.balance <= i.minThreshold);
  // عرض اسم المحل الديناميكي
  const storeNameEl = document.getElementById('restockStoreName');
  if (storeNameEl) {
    const name = storeProfile ? storeProfile.name : 'إدارة وتوجيه المحل';
    storeNameEl.textContent = '🏪 ' + name;
  }
  let html = '';
  if (items.length === 0) {
    if (ITEMS.length === 0) {
      html = '<div style="text-align:center;padding:40px"><div style="font-size:48px;margin-bottom:12px">📭</div><div style="font-size:18px;color:var(--text-secondary);font-weight:700">لا توجد أصناف بعد</div><div style="font-size:13px;color:var(--text-hint);margin-top:8px">أضف أصناف من شاشة المخزن</div></div>';
    } else {
      html = '<div style="text-align:center;padding:40px"><div style="font-size:48px;margin-bottom:12px">✅</div><div style="font-size:18px;color:var(--in-stock);font-weight:700">كل الأصناف متوفرة</div><div style="font-size:13px;color:var(--text-secondary);margin-top:8px">لا توجد أصناف تحتاج إعادة طلب</div></div>';
    }
  } else {
    items.forEach((i, idx) => {
      const suggested = Math.max(0, i.targetQty - i.balance);
      const numColor = i.balance <= 0 ? 'var(--out-stock)' : 'var(--low-stock)';
      const itemCls = i.balance <= 0 ? 'alert-out' : 'alert-low';
      html += `<div class="restock-item ${itemCls}"><div class="restock-num" style="background:${numColor}">${idx+1}</div><div class="restock-info"><div class="restock-name">${i.emoji} ${i.name}</div><div class="restock-avail" style="color:${numColor}">المتاح: ${fmtQty(i.balance)} ${i.unit}</div><div class="restock-min">الحد الأدنى: ${fmtQty(i.minThreshold)} ${i.unit}</div></div><input type="number" class="restock-qty" value="${suggested}" min="0" data-id="${i.id}"><span class="restock-unit">${i.unit}</span></div>`;
    });
  }
  document.getElementById('restockList').innerHTML = html;
}

function sendWhatsApp() {
  const items = ITEMS.filter(i => i.status === 'active' && i.balance <= i.minThreshold);
  if (items.length === 0) { showToast('لا توجد أصناف مطلوبة'); return; }
  const inputs = document.querySelectorAll('.restock-qty');
  const customQty = {};
  inputs.forEach(inp => { customQty[inp.dataset.id] = parseFloat(inp.value) || 0; });
  const today = new Date().toLocaleDateString('ar-EG', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  let msg = '━━━━━━━━━━━━━━━━━━━━\n📋 كشف المطلوب\n🏪 ' + (storeProfile ? storeProfile.name : 'إدارة وتوجيه المحل') + '\n📅 ' + today + '\n━━━━━━━━━━━━━━━━━━━━\n\n';
  let idx = 1;
  items.forEach(i => {
    const qty = customQty[i.id] || Math.max(0, i.targetQty - i.balance);
    if (qty <= 0) return;
    msg += `${idx}. ${i.name}\n   الكمية: ${fmtQty(qty)} ${i.unit}\n   المتاح: ${fmtQty(i.balance)} ${i.unit}\n\n`;
    idx++;
  });
  msg += '━━━━━━━━━━━━━━━━━━━━\nعدد الأصناف: ' + (idx-1) + '\n\nتم إنشاء الكشف بواسطة تطبيق إدارة وتوجيه المحل';

  // إرسال عبر واتساب برقم المستخدم
  const userPhone = (currentUser && currentUser.phone) || (storeProfile && storeProfile.phone) || '';
  if (userPhone) {
    // تنظيف الرقم (إزالة كل ما ليس رقماً)
    let cleanPhone = userPhone.replace(/[^0-9]/g, '');
    // لو يبدأ بـ 0، نستبدله بـ 2 (لمصر) أو 20 (لكود مصر الكامل)
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '2' + cleanPhone;  // 20 للمصر، لكن 2 + 01xxxxxxxxx = 201xxxxxxxxx
    } else if (!cleanPhone.startsWith('20')) {
      cleanPhone = '20' + cleanPhone;
    }
    // فتح واتساب برقم المستخدم
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
    window.open(whatsappUrl, '_blank');
    showToast('تم فتح واتساب برقمك');
  } else {
    // لو مفيش رقم، استخدم Share API
    if (navigator.share) {
      navigator.share({ text: msg, title: 'كشف المطلوب' }).then(() => {
        showToast('تم إرسال الكشف');
      }).catch(() => {});
    } else {
      showToast('أضف رقم هاتف في بياناتك أولاً');
      setTimeout(() => alert('معاينة رسالة واتساب:\n\n' + msg), 200);
    }
  }
}

// ===== الحسابات =====
function setAccountsTab(tab, btn) {
  currentAccountsTab = tab;
  btn.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('accountsToday').classList.toggle('hidden', tab !== 'today');
  document.getElementById('accountsHistory').classList.toggle('hidden', tab !== 'history');
}
function renderAccounts() {
  const today = new Date().toLocaleDateString('ar-EG', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  document.getElementById('todayDate').textContent = today;
  document.getElementById('restockDate').textContent = '📅 ' + today;
  const t = nowDateStr();
  const todayRevenues = REVENUES.filter(r => (r.date || t) === t);
  const todayExpenses = EXPENSES.filter(e => (e.date || t) === t);
  const rev = todayRevenues.reduce((s,r)=>s+r.amount,0);
  const exp = todayExpenses.reduce((s,e)=>s+e.amount,0);
  const net = rev - exp;
  document.getElementById('accountsSummary').innerHTML = `
    <div class="summary-row"><span>إجمالي الإيرادات</span><span class="value" style="color:var(--revenue)">${fmtMoney(rev)}</span></div>
    <div class="summary-row"><span>إجمالي المصروفات</span><span class="value" style="color:var(--expense)">${fmtMoney(exp)}</span></div>
    <div class="summary-row" style="border-top:2px solid var(--primary);padding-top:12px"><span><strong>صافي الدرج</strong></span><span class="value" style="color:${net>=0?'var(--primary)':'var(--expense)'};font-size:18px">${fmtMoney(net)}</span></div>
    <div style="display:flex;gap:6px;margin-top:12px">
      <button class="supplier-btn" onclick="showScreen('reserve')" style="flex:1;padding:10px;font-size:12px;background:linear-gradient(135deg,var(--low-stock),#b8860b);color:white;border:none">💵 الخزنة: ${fmtMoney(cashReserve)}</button>
    </div>
    <button class="close-day-btn" onclick="closeDay()">🔒 قفيل اليوم ونقله للسجل</button>
  `;
  document.getElementById('revenuesList').innerHTML = todayRevenues.length === 0 ? '<div class="alert-card" style="background:var(--surface)">لا توجد إيرادات النهاردة</div>' : todayRevenues.map(r => `<div class="txn-item txn-rev"><div class="txn-info"><div class="txn-desc">${r.desc}</div><div class="txn-sub">🕐 ${r.time}${r.date && r.date !== t ? ' — ' + r.date : ''}</div></div><div style="display:flex;align-items:center;gap:8px"><span class="txn-amount">${fmtMoney(r.amount)}</span><button class="edit-icon-btn" onclick="deleteRevenue(${r.id})" title="حذف" style="width:28px;height:28px;border-radius:6px">🗑️</button></div></div>`).join('');
  const catLabels = { purchase:'شراء بضاعة', utilities:'كهرباء ومياه', rent:'إيجار', wages:'أجور', transport:'نقل ومواصلات', other:'مصروفات أخرى' };
  document.getElementById('expensesList').innerHTML = todayExpenses.length === 0 ? '<div class="alert-card" style="background:var(--surface)">لا توجد مصروفات النهاردة</div>' : todayExpenses.map(e => `<div class="txn-item txn-exp"><div class="txn-info"><div class="txn-desc">${e.desc || catLabels[e.category]}</div><div class="txn-sub">${catLabels[e.category]} - 🕐 ${e.time}</div></div><div style="display:flex;align-items:center;gap:8px"><span class="txn-amount">${fmtMoney(e.amount)}</span><button class="edit-icon-btn" onclick="deleteExpense(${e.id})" title="حذف" style="width:28px;height:28px;border-radius:6px">🗑️</button></div></div>`).join('');
  document.getElementById('historyList').innerHTML = HISTORY.length === 0 ? '<div class="alert-card" style="background:var(--surface)">السجل فاضي — لما تقفل اليوم هيتسجل هنا بتاريخه مع كل تفاصيله</div>' : HISTORY.map((h, idx) => {
    const d = h.date ? new Date(h.date + 'T00:00:00').toLocaleDateString('ar-EG', { weekday:'long', day:'numeric', month:'long', year:'numeric' }) : 'سجل سابق (قبل إضافة التواريخ)';
    const hasDetails = (h.revenues && h.revenues.length) || (h.expenses && h.expenses.length);
    return `<div class="history-item">
      <div class="history-main" ${hasDetails ? `onclick="toggleHistDetail(${idx})"` : ''} style="cursor:${hasDetails ? 'pointer' : 'default'}">
        <div><div class="history-date">📅 ${d}${h.closedAt ? ` <small style="color:var(--text-secondary)">(اتقفل ${h.closedAt})</small>` : ''}</div><div class="history-sub">إيراد: ${fmtMoney(h.rev)} | مصروف: ${fmtMoney(h.exp)}</div></div>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="history-net" style="color:${h.net>=0?'var(--primary)':'var(--expense)'}">${fmtMoney(h.net)}</div>
          <button class="edit-icon-btn" onclick="event.stopPropagation(); deleteHistory(${idx})" title="حذف سجل اليوم" style="width:28px;height:28px;border-radius:6px;background:rgba(198,40,40,.12)">🗑️</button>
          ${hasDetails ? '<span class="hist-chevron">▾</span>' : ''}
        </div>
      </div>
      ${hasDetails ? `<div class="hist-details hidden" id="histDetail_${idx}">
        ${(h.revenues && h.revenues.length) ? '<div class="hist-sec-title">💵 الإيرادات</div>' + h.revenues.map((r, ri) => `<div class="hist-row"><span>${r.desc || 'إيراد'} <small>🕐 ${r.time || ''}</small></span><span style="display:flex;align-items:center;gap:6px"><b style="color:var(--revenue)">${fmtMoney(r.amount)}</b><button class="edit-icon-btn" onclick="deleteHistEntry(${idx},'rev',${ri})" title="حذف الحركة" style="width:24px;height:24px;border-radius:6px;background:rgba(198,40,40,.12)">🗑️</button></span></div>`).join('') : ''}
        ${(h.expenses && h.expenses.length) ? '<div class="hist-sec-title">📤 المصروفات</div>' + h.expenses.map((e, ei) => `<div class="hist-row"><span>${e.desc || catLabels[e.category] || 'مصروف'} <small>🕐 ${e.time || ''}</small></span><span style="display:flex;align-items:center;gap:6px"><b style="color:var(--expense)">${fmtMoney(e.amount)}</b><button class="edit-icon-btn" onclick="deleteHistEntry(${idx},'exp',${ei})" title="حذف الحركة" style="width:24px;height:24px;border-radius:6px;background:rgba(198,40,40,.12)">🗑️</button></span></div>`).join('') : ''}
      </div>` : ''}
    </div>`;
  }).join('');
}

function addRevenue() {
  modalMode = 'revenue';
  document.getElementById('modalTitle').textContent = 'إضافة إيراد';
  document.getElementById('modalAmount').value = '';
  document.getElementById('modalDesc').value = '';
  document.getElementById('modalCategoryWrap').classList.add('hidden');
  document.getElementById('modalOverlay').classList.remove('hidden');
}
function addExpense() {
  modalMode = 'expense';
  document.getElementById('modalTitle').textContent = 'إضافة مصروف';
  document.getElementById('modalAmount').value = '';
  document.getElementById('modalDesc').value = '';
  document.getElementById('modalCategoryWrap').classList.remove('hidden');
  document.getElementById('modalOverlay').classList.remove('hidden');
}
function closeModal() { document.getElementById('modalOverlay').classList.add('hidden'); modalMode = null; }
function confirmModal() {
  const amount = parseFloat(document.getElementById('modalAmount').value);
  const desc = document.getElementById('modalDesc').value.trim();
  if (isNaN(amount) || amount <= 0) { showToast('أدخل مبلغاً صحيحاً'); return; }
  if (modalMode === 'revenue') {
    REVENUES.push({ id: Date.now(), amount, desc: desc || 'إيراد', date: nowDateStr(), time: nowTimeStr() });
    // النسبة التلقائية للخزنة
    if (reserveSettings.autoPercent > 0) {
      const autoAmount = Math.round(amount * reserveSettings.autoPercent / 100);
      if (autoAmount > 0) {
        cashReserve += autoAmount;
        reserveLog.unshift({ id: Date.now(), type: 'add', amount: autoAmount, balance: cashReserve, date: nowDateStr(), time: nowTimeStr(), auto: true });
        showToast(`تمت إضافة ${reserveSettings.autoPercent}% تلقائياً للخزنة: ${fmtMoney(autoAmount)}`);
      }
    }
    showToast('تمت إضافة الإيراد');
  } else if (modalMode === 'expense') {
    const cat = document.getElementById('modalCategory').value;
    EXPENSES.push({ id: Date.now(), amount, category: cat, desc, date: nowDateStr(), time: nowTimeStr() });
    showToast('تمت إضافة المصروف');
  }
  saveData();
  closeModal(); renderAccounts(); renderDashboard();
}

// حذف إيراد
function deleteRevenue(id) {
  if (!confirm('حذف هذا الإيراد؟')) return;
  REVENUES = REVENUES.filter(r => r.id !== id);
  saveData();
  renderAccounts(); renderDashboard();
  showToast('تم حذف الإيراد');
}

// ===== الخزنة =====
function addToReserve() {
  const amount = prompt('كم تريد إضافة للخزنة؟');
  if (amount === null) return;
  const n = parseFloat(amount);
  if (isNaN(n) || n <= 0) { showToast('مبلغ غير صحيح'); return; }
  cashReserve += n;
  reserveLog.unshift({ id: Date.now(), type: 'add', amount: n, balance: cashReserve, date: nowDateStr(), time: nowTimeStr() });
  saveData();
  renderReserve(); renderAccounts(); renderDashboard();
  showToast('تمت الإضافة للخزنة: ' + fmtMoney(n));
}
function withdrawFromReserve() {
  if (cashReserve <= 0) { showToast('الخزنة فاضية'); return; }
  const amount = prompt('كم تريد سحب من الخزنة؟\nالمتاح: ' + fmtMoney(cashReserve));
  if (amount === null) return;
  const n = parseFloat(amount);
  if (isNaN(n) || n <= 0) { showToast('مبلغ غير صحيح'); return; }
  if (n > cashReserve) { showToast('المبلغ أكبر من المتاح'); return; }
  cashReserve -= n;
  // السحب من الخزنة بيتحول للدرج الأساسي (يتسجل كإيراد في حسابات النهاردة)
  const logId = Date.now();
  reserveLog.unshift({ id: logId, type: 'withdraw', amount: n, balance: cashReserve, date: nowDateStr(), time: nowTimeStr(), transfer: true });
  REVENUES.push({ id: logId + 1, amount: n, desc: 'تحويل من الخزنة', date: nowDateStr(), time: nowTimeStr(), reserveRef: logId });
  saveData();
  renderReserve(); renderAccounts(); renderDashboard();
  showToast('تم تحويل ' + fmtMoney(n) + ' من الخزنة للدرج الأساسي');
}

// عرض شاشة الخزنة
function renderReserve() {
  document.getElementById('reserveValue').textContent = fmtMoney(cashReserve);

  // تعبئة الإعدادات
  const targetInput = document.getElementById('reserveTarget');
  const autoInput = document.getElementById('reserveAutoPercent');
  const alertCheckbox = document.getElementById('reserveAlert');
  if (targetInput) targetInput.value = reserveSettings.target || '';
  if (autoInput) autoInput.value = reserveSettings.autoPercent || '';
  if (alertCheckbox) alertCheckbox.checked = reserveSettings.alert || false;

  // تنبيه نقص الخزنة
  const alertMsg = document.getElementById('reserveAlertMsg');
  if (alertMsg) {
    const showAlert = reserveSettings.alert && reserveSettings.target > 0 && cashReserve < reserveSettings.target;
    alertMsg.style.display = showAlert ? 'block' : 'none';
  }

  // سجل العمليات
  const logEl = document.getElementById('reserveLogList');
  if (logEl) {
    logEl.innerHTML = reserveLog.length === 0
      ? '<div class="alert-card" style="background:var(--surface)">لا توجد عمليات بعد</div>'
      : reserveLog.map(l => {
          const isInflow = l.type === 'add';
          const color = l.transfer ? 'var(--primary)' : (isInflow ? 'var(--in-stock)' : 'var(--out-stock)');
          const icon = l.transfer ? '🔄' : (isInflow ? '➕' : '➖');
          const label = l.transfer ? 'تحويل للدرج الأساسي' : (isInflow ? 'إضافة' : 'سحب');
          const autoTag = l.auto ? ' (تلقائي)' : '';
          return `<div class="txn-item" style="border-color:${color}33"><div class="txn-info"><div class="txn-desc">${icon} ${label}${autoTag}</div><div class="txn-sub">${l.date} ${l.time} | الرصيد: ${fmtMoney(l.balance)}</div></div><div style="display:flex;align-items:center;gap:8px"><span class="txn-amount" style="color:${color}">${isInflow ? '+' : '-'}${fmtMoney(l.amount)}</span><button class="edit-icon-btn" onclick="deleteReserveLog(${l.id})" title="حذف" style="width:28px;height:28px;border-radius:6px">🗑️</button></div></div>`;
        }).join('');
    // زر تصفير الدرج
    if (cashReserve > 0) {
      logEl.innerHTML += `<button class="delete-item-btn" onclick="clearReserve()" style="margin-top:12px">🗑️ تصفير الخزنة بالكامل</button>`;
    }
  }
}

// حذف عملية من سجل الخزنة
function deleteReserveLog(id) {
  const entry = reserveLog.find(e => e.id === id);
  if (!entry) return;
  if (!confirm('حذف هذه العملية؟\nسيتم تعديل رصيد الخزنة.')) return;
  // عكس أثر العملية
  if (entry.type === 'add') {
    cashReserve -= entry.amount;
  } else {
    cashReserve += entry.amount;
    // لو العملية كانت تحويل للدرج الأساسي نشيل الإيراد المرتبط بيها كمان
    if (entry.transfer) {
      REVENUES = REVENUES.filter(r => r.reserveRef !== entry.id);
    }
  }
  if (cashReserve < 0) cashReserve = 0;
  reserveLog = reserveLog.filter(e => e.id !== id);
  saveData();
  renderReserve(); renderAccounts(); renderDashboard();
  showToast('تم حذف العملية');
}

// تصفير الخزنة
function clearReserve() {
  if (cashReserve <= 0) { showToast('الدرج فارغ'); return; }
  if (!confirm('⚠ تصفير الخزنة بالكامل؟\nسيصبح الرصيد صفر.')) return;
  cashReserve = 0;
  reserveLog = [];
  saveData();
  renderReserve(); renderAccounts(); renderDashboard();
  showToast('تم تصفير الخزنة');
}

// حفظ إعدادات الخزنة
function saveReserveSettings() {
  reserveSettings.target = parseFloat(document.getElementById('reserveTarget').value) || 0;
  reserveSettings.autoPercent = parseFloat(document.getElementById('reserveAutoPercent').value) || 0;
  reserveSettings.alert = document.getElementById('reserveAlert').checked;
  saveData();
  // تحديث تنبيه النقص
  const alertMsg = document.getElementById('reserveAlertMsg');
  if (alertMsg) {
    const showAlert = reserveSettings.alert && reserveSettings.target > 0 && cashReserve < reserveSettings.target;
    alertMsg.style.display = showAlert ? 'block' : 'none';
  }
}
// حذف مصروف
function deleteExpense(id) {
  if (!confirm('حذف هذا المصروف؟')) return;
  EXPENSES = EXPENSES.filter(e => e.id !== id);
  saveData();
  renderAccounts(); renderDashboard();
  showToast('تم حذف المصروف');
}
// حذف بيع
function deleteSale(id) {
  if (!confirm('حذف هذا البيع؟')) return;
  SALES = SALES.filter(s => s.id !== id);
  saveData();
  renderSales(); renderDashboard(); renderAccounts();
  showToast('تم حذف البيع');
}
// حذف فاتورة شراء — بيرجّع أثرها من المخزون والمورد والحسابات
function deletePurchase(id) {
  const p = PURCHASES.find(x => x.id === id);
  if (!p) return;
  if (!confirm('حذف فاتورة شراء #' + id + '؟\nهيتم رجوع أرصدة المخزون وحساب المورد وشيل مصروف الدفعة من حسابات النهاردة.')) return;
  revertPurchaseEffects(p);
  PURCHASES = PURCHASES.filter(x => x.id !== id);
  saveData();
  renderPurchases(); renderInventory(); renderDashboard(); renderAccounts(); renderSuppliers();
  showToast('تم حذف الفاتورة ورجوع كل الأثر');
}

// تعديل فاتورة شراء موجودة
function editPurchase(id) {
  const p = PURCHASES.find(x => x.id === id);
  if (!p) return;
  editingPurchaseId = id;
  document.getElementById('purchaseModalTitle').textContent = '✎ تعديل فاتورة شراء #' + id;
  document.getElementById('purchaseSupplier').value = p.supplierName || '';
  document.getElementById('purchasePaid').value = p.paid || 0;
  document.getElementById('purchaseNotes').value = p.notes || '';
  purchaseLines = p.lines.map(l => ({ itemName: l.itemName, qty: l.qty, costPrice: l.costPrice }));
  renderPurchaseLines();
  updatePurchaseRemaining();
  document.getElementById('purchaseModalOverlay').classList.remove('hidden');
}

// ===== الموردون =====
function callSupplier(phone, e) {
  if (e) e.preventDefault();
  // فتح تطبيق الهاتف للاتصال مباشرة
  window.location.href = 'tel:' + phone;
}
function renderSuppliers() {
  const totalDebt = SUPPLIERS.reduce((s, x) => s + x.balance, 0);
  const debtEl = document.getElementById('debtSummary');
  debtEl.className = 'debt-summary' + (totalDebt === 0 ? ' zero' : '');
  debtEl.innerHTML = `<div class="debt-label">إجمالي الديون المستحقة</div><div class="debt-value">${fmtMoney(totalDebt)}</div>`;
  document.getElementById('suppliersList').innerHTML = SUPPLIERS.map(s => `
    <div class="supplier-card">
      <div class="supplier-header">
        <div><div class="supplier-name">${s.name}</div><div class="supplier-phone">📞 ${s.phone ? `<a href="tel:${s.phone}" onclick="callSupplier('${s.phone}', event)" style="color:var(--primary);text-decoration:underline;cursor:pointer;font-weight:700">${s.phone}</a>` : 'بدون'}</div></div>
        <div class="status-badge ${s.balance > 0 ? 'badge-out' : 'badge-available'}"><span class="dot" style="background:${s.balance > 0 ? 'var(--out-stock)' : 'var(--in-stock)'}"></span>${s.balance > 0 ? 'مستحق' : 'خالص'}</div>
      </div>
      <div class="supplier-stats">
        <div class="supplier-stat"><div class="supplier-stat-label">مستحق</div><div class="supplier-stat-value" style="color:var(--expense)">${fmtMoney(s.totalDue)}</div></div>
        <div class="supplier-stat"><div class="supplier-stat-label">مدفوع</div><div class="supplier-stat-value" style="color:var(--revenue)">${fmtMoney(s.totalPaid)}</div></div>
        <div class="supplier-stat"><div class="supplier-stat-label">الرصيد</div><div class="supplier-stat-value" style="color:${s.balance > 0 ? 'var(--expense)' : 'var(--in-stock)'}">${fmtMoney(s.balance)}</div></div>
      </div>
      <div class="supplier-actions">
        <button class="supplier-btn" onclick="openDebtModal(${s.id})">➕ إضافة دين</button>
        <button class="supplier-btn" onclick="openPaymentModal(${s.id})">💵 تسجيل دفعة</button>
        <button class="supplier-btn" onclick="viewSupplierStatement(${s.id})">📋 كشف حساب</button>
        <button class="supplier-btn" onclick="editSupplier(${s.id})">✎ تعديل</button>
      </div>
    </div>
  `).join('');
}

function openAddSupplier() {
  editingSupplierId = null;
  document.getElementById('supplierModalTitle').textContent = 'إضافة مورد';
  ['supplierName','supplierPhone','supplierAddress','supplierNotes'].forEach(id => document.getElementById(id).value = '');
  updateContactPickerVisibility();
  document.getElementById('supplierModalOverlay').classList.remove('hidden');
}
// إظهار زر «من جهات الاتصال» فقط على الأجهزة اللي بتدعم Contact Picker API (أندرويد كروم)
function updateContactPickerVisibility() {
  const btn = document.getElementById('pickContactBtn');
  if (!btn) return;
  const supported = ('contacts' in navigator) && typeof navigator.contacts.select === 'function';
  btn.style.display = supported ? '' : 'none';
}
// جلب اسم ورقم هاتف المورد من جهات اتصال الموبايل مباشرة
async function pickSupplierContact() {
  try {
    if (!('contacts' in navigator) || typeof navigator.contacts.select !== 'function') {
      showToast('جلب جهات الاتصال غير مدعوم على هذا الجهاز — اكتب الرقم يدوياً');
      return;
    }
    const contacts = await navigator.contacts.select(['name', 'tel'], { multiple: false });
    if (!contacts || !contacts.length) return; // المستخدم ألغى
    const c = contacts[0];
    const name = (c.name && c.name[0]) || '';
    const tel = (c.tel && c.tel[0]) || '';
    if (name) document.getElementById('supplierName').value = name;
    if (tel) document.getElementById('supplierPhone').value = tel.replace(/[^\d+]/g, '');
    showToast('تم جلب البيانات من جهة الاتصال');
  } catch (err) {
    // المستخدم رفض الإذن أو ألغى — مفيش حاجة تتغير
    if (err && err.name !== 'AbortError' && err.name !== 'NotAllowedError') {
      showToast('تعذر جلب جهة الاتصال — اكتب الرقم يدوياً');
    }
  }
}
function editSupplier(id) {
  const s = SUPPLIERS.find(x => x.id === id);
  if (!s) return;
  editingSupplierId = id;
  document.getElementById('supplierModalTitle').textContent = 'تعديل مورد: ' + s.name;
  document.getElementById('supplierName').value = s.name;
  document.getElementById('supplierPhone').value = s.phone || '';
  document.getElementById('supplierAddress').value = s.address || '';
  document.getElementById('supplierNotes').value = s.notes || '';
  updateContactPickerVisibility();
  document.getElementById('supplierModalOverlay').classList.remove('hidden');
  // إظهار زر الحذف عند التعديل
  document.getElementById('deleteSupplierBtn').style.display = 'block';
}
function closeSupplierModal() { document.getElementById('supplierModalOverlay').classList.add('hidden'); editingSupplierId = null; document.getElementById('deleteSupplierBtn').style.display = 'none'; }
function saveSupplierFromModal() {
  const name = document.getElementById('supplierName').value.trim();
  if (!name) { showToast('أدخل اسم المورد'); return; }
  const phone = document.getElementById('supplierPhone').value.trim();
  const address = document.getElementById('supplierAddress').value.trim();
  const notes = document.getElementById('supplierNotes').value.trim();
  if (editingSupplierId === null) {
    SUPPLIERS.push({ id: nextSupplierId++, name, phone, address, totalDue: 0, totalPaid: 0, balance: 0, notes });
    showToast('تمت إضافة المورد');
  } else {
    const s = SUPPLIERS.find(x => x.id === editingSupplierId);
    if (s) { s.name = name; s.phone = phone; s.address = address; s.notes = notes; }
    showToast('تم تحديث المورد');
  }
  saveData();
  closeSupplierModal(); renderSuppliers();
}

function openPaymentModal(id) {
  const s = SUPPLIERS.find(x => x.id === id);
  if (!s) return;
  paymentSupplierId = id;
  document.getElementById('paymentSupplierName').textContent = s.name + ' (مستحق: ' + fmtMoney(s.balance) + ')';
  document.getElementById('paymentAmount').value = '';
  document.getElementById('paymentNotes').value = '';
  document.getElementById('paymentModalOverlay').classList.remove('hidden');
}
function closePaymentModal() { document.getElementById('paymentModalOverlay').classList.add('hidden'); paymentSupplierId = null; }
function confirmPayment() {
  const s = SUPPLIERS.find(x => x.id === paymentSupplierId);
  if (!s) return;
  const amount = parseFloat(document.getElementById('paymentAmount').value);
  const notes = (document.getElementById('paymentNotes').value || '').trim();
  if (isNaN(amount) || amount <= 0) { showToast('أدخل مبلغاً صحيحاً'); return; }
  if (amount > s.balance) { showToast('المبلغ أكبر من الدين المتبقي (' + fmtMoney(s.balance) + ')'); return; }
  s.totalPaid += amount;
  s.balance = s.totalDue - s.totalPaid;
  // سجل دفعات المورد (عشان يفضل فيه تاريخ للدفعات)
  if (!Array.isArray(s.payments)) s.payments = [];
  s.payments.unshift({ amount: amount, date: nowDateStr(), time: nowTimeStr(), notes: notes });
  // مصروف في حسابات النهاردة → الدفعة بتتخصم من الدرج الأساسي (صافي إيرادات − مصروفات اليوم)
  EXPENSES.push({ id: Date.now(), amount: amount, category: 'purchase', desc: 'دفعة مورد: ' + s.name + (notes ? ' — ' + notes : ''), date: nowDateStr(), time: nowTimeStr() });
  saveData();
  showToast('تم تسجيل الدفعة: ' + fmtMoney(amount) + ' — اتخصمت من الدرج الأساسي — المتبقي: ' + fmtMoney(s.balance));
  closePaymentModal(); renderSuppliers(); renderAccounts(); renderDashboard();
}

// ===== إضافة دين للمورد (اللي بنتعامل معاه أجل) =====
function openDebtModal(id) {
  const s = SUPPLIERS.find(x => x.id === id);
  if (!s) return;
  debtSupplierId = id;
  document.getElementById('debtSupplierName').textContent = s.name + ' (الدين الحالي: ' + fmtMoney(s.balance) + ')';
  document.getElementById('debtAmount').value = '';
  document.getElementById('debtNotes').value = '';
  document.getElementById('debtModalOverlay').classList.remove('hidden');
}
function closeDebtModal() { document.getElementById('debtModalOverlay').classList.add('hidden'); debtSupplierId = null; }
function confirmDebt() {
  const s = SUPPLIERS.find(x => x.id === debtSupplierId);
  if (!s) return;
  const amount = parseFloat(document.getElementById('debtAmount').value);
  if (isNaN(amount) || amount <= 0) { showToast('أدخل مبلغاً صحيحاً'); return; }
  s.totalDue += amount;
  s.balance = s.totalDue - s.totalPaid;
  saveData();
  showToast('تم تسجيل الدين: ' + fmtMoney(amount) + ' - الإجمالي: ' + fmtMoney(s.balance));
  closeDebtModal(); renderSuppliers();
}

function viewSupplierStatement(id) {
  const s = SUPPLIERS.find(x => x.id === id);
  if (!s) return;
  const purchases = PURCHASES.filter(p => p.supplierId === id);
  let msg = '━━━━━━━━━━━━━━━━━━━━\n📋 كشف حساب مورد\n🏪 ' + (storeProfile ? storeProfile.name : 'إدارة وتوجيه المحل') + '\n👤 المورد: ' + s.name + '\n📅 ' + new Date().toLocaleDateString('ar-EG') + '\n━━━━━━━━━━━━━━━━━━━━\n\nإجمالي المستحق: ' + fmtMoney(s.totalDue) + '\nإجمالي المدفوع: ' + fmtMoney(s.totalPaid) + '\nالرصيد المتبقي: ' + fmtMoney(s.balance) + '\n\n━━━ الفواتير ━━━\n';
  purchases.forEach(p => { msg += '• ' + p.date + ' - إجمالي: ' + fmtMoney(p.total) + ' (مدفوع: ' + fmtMoney(p.paid) + ')\n'; });
  alert(msg);
}

// ===== المشتريات =====
function renderPurchases() {
  document.getElementById('purchasesList').innerHTML = PURCHASES.map(p => {
    const supplier = p.supplierId ? SUPPLIERS.find(s => s.id === p.supplierId) : null;
    const supplierDisplayName = p.supplierName || (supplier ? supplier.name : 'بدون مورد');
    return `<div class="purchase-card">
      <div class="purchase-header">
        <div><div class="purchase-date">📅 ${p.date}</div><div class="purchase-supplier">👤 ${supplierDisplayName}</div></div>
        <div class="status-badge ${p.remaining > 0 ? 'badge-out' : 'badge-available'}"><span class="dot" style="background:${p.remaining > 0 ? 'var(--out-stock)' : 'var(--in-stock)'}"></span>${p.remaining > 0 ? 'متبقي' : 'خالص'}</div>
      </div>
      <div class="purchase-amounts"><span class="total">الإجمالي: ${fmtMoney(p.total)}</span><span class="remaining">متبقي: ${fmtMoney(p.remaining)}</span></div>
      <div style="font-size:11px;color:var(--text-secondary);margin-top:4px">بنود: ${p.lines.length} | مدفوع: ${fmtMoney(p.paid)}</div>
      <div style="display:flex;gap:6px;margin-top:8px">
        <button class="edit-icon-btn" onclick="editPurchase(${p.id})" title="تعديل" style="flex:1;height:34px;border-radius:8px;background:rgba(25,118,210,.12);color:var(--primary);font-weight:700">✎ تعديل الفاتورة</button>
        <button class="edit-icon-btn" onclick="deletePurchase(${p.id})" title="حذف" style="flex:1;height:34px;border-radius:8px;background:rgba(198,40,40,.12);color:var(--out-stock);font-weight:700">🗑️ حذف الفاتورة</button>
      </div>
    </div>`;
  }).reverse().join('');
}

function openAddPurchase() {
  editingPurchaseId = null;
  document.getElementById('purchaseModalTitle').textContent = 'فاتورة شراء جديدة';
  purchaseLines = [];
  document.getElementById('purchaseSupplier').value = '';
  document.getElementById('purchasePaid').value = '0';
  document.getElementById('purchaseNotes').value = '';
  addPurchaseLine();
  document.getElementById('purchaseModalOverlay').classList.remove('hidden');
}
function closePurchaseModal() { document.getElementById('purchaseModalOverlay').classList.add('hidden'); purchaseLines = []; editingPurchaseId = null; }

function addPurchaseLine() {
  purchaseLines.push({ itemName: '', qty: 1, costPrice: 0 });
  renderPurchaseLines();
}
function removePurchaseLine(idx) { purchaseLines.splice(idx, 1); renderPurchaseLines(); }
function updatePurchaseLine(idx, field, value) {
  if (field === 'itemName') {
    purchaseLines[idx].itemName = value;
  } else {
    purchaseLines[idx][field] = parseFloat(value) || 0;
  }
  // تحديث الإجمالي الفرعي فقط (بدون إعادة render كاملة للحفاظ على focus)
  const subtotal = purchaseLines[idx].qty * purchaseLines[idx].costPrice;
  const subEl = document.querySelector(`.purchase-line:nth-child(${idx + 1}) .purchase-line-sub span`);
  if (subEl) subEl.textContent = `الإجمالي الفرعي: ${fmtMoney(subtotal)}`;
  const total = purchaseLines.reduce((s, l) => s + l.qty * l.costPrice, 0);
  document.getElementById('purchaseTotal').textContent = fmtMoney(total);
  updatePurchaseRemaining();
}

function renderPurchaseLines() {
  const container = document.getElementById('purchaseLinesContainer');
  container.innerHTML = purchaseLines.map((line, idx) => {
    const subtotal = line.qty * line.costPrice;
    return `<div class="purchase-line">
      <div class="purchase-line-row">
        <input type="text" placeholder="اكتب اسم الصنف" value="${line.itemName || ''}" oninput="updatePurchaseLine(${idx},'itemName',this.value)">
        <input type="number" placeholder="كمية" value="${line.qty}" min="0" oninput="updatePurchaseLine(${idx},'qty',this.value)">
        <input type="number" placeholder="سعر" value="${line.costPrice}" min="0" oninput="updatePurchaseLine(${idx},'costPrice',this.value)">
      </div>
      <div class="purchase-line-sub"><span>الإجمالي الفرعي: ${fmtMoney(subtotal)}</span><button class="purchase-line-del" onclick="removePurchaseLine(${idx})">🗑️</button></div>
    </div>`;
  }).join('');
  const total = purchaseLines.reduce((s, l) => s + l.qty * l.costPrice, 0);
  document.getElementById('purchaseTotal').textContent = fmtMoney(total);
  updatePurchaseRemaining();
}
function updatePurchaseRemaining() {
  const total = purchaseLines.reduce((s, l) => s + l.qty * l.costPrice, 0);
  const paid = parseFloat(document.getElementById('purchasePaid').value) || 0;
  const remaining = total - paid;
  document.getElementById('purchaseRemaining').textContent = fmtMoney(remaining);
}

function savePurchase() {
  const validLines = purchaseLines.filter(l => l.itemName && l.itemName.trim() && l.qty > 0);
  if (validLines.length === 0) { showToast('أضف صنفاً واحداً على الأقل'); return; }
  const supplierName = document.getElementById('purchaseSupplier').value.trim();
  const lines = validLines.map(l => {
    const name = l.itemName.trim();
    // البحث عن الصنف بالاسم
    const existingItem = ITEMS.find(i => i.name.toLowerCase() === name.toLowerCase());
    return {
      itemId: existingItem ? existingItem.id : null,
      itemName: name,
      qty: l.qty,
      unit: existingItem ? existingItem.unit : 'قطعة',
      costPrice: l.costPrice,
      subtotal: l.qty * l.costPrice
    };
  });
  const total = lines.reduce((s, l) => s + l.subtotal, 0);
  const paid = parseFloat(document.getElementById('purchasePaid').value) || 0;
  const remaining = total - paid;
  const notes = document.getElementById('purchaseNotes').value.trim();

  // ===== وضع التعديل: رجّع أثر الفاتورة القديمة ثم طبّق الجديدة =====
  if (editingPurchaseId) {
    const p = PURCHASES.find(x => x.id === editingPurchaseId);
    if (p) {
      revertPurchaseEffects(p);
      p.supplierName = supplierName;
      p.lines = lines;
      p.total = total;
      p.paid = paid;
      p.remaining = remaining;
      p.notes = notes;
      applyPurchaseEffects(p.id, lines, total, paid, supplierName);
      saveData();
      showToast('تم تعديل الفاتورة وتحديث المخزون والحسابات');
      closePurchaseModal();
      editingPurchaseId = null;
      renderPurchases(); renderInventory(); renderDashboard(); renderAccounts(); renderSuppliers();
      return;
    }
    editingPurchaseId = null;
  }

  const purchaseId = nextPurchaseId++;
  PURCHASES.push({ id: purchaseId, supplierName, supplierId: null, date: nowDateStr(), lines, total, paid, remaining, notes });
  applyPurchaseEffects(purchaseId, lines, total, paid, supplierName);

  saveData();
  showToast('تم حفظ الفاتورة وتحديث المخزون');
  closePurchaseModal();
  renderPurchases(); renderInventory(); renderDashboard(); renderAccounts(); renderSuppliers();
}

// رجوع كل آثار فاتورة شراء (مخزون + مورد + مصروف الدفعة) قبل تعديلها أو حذفها
function revertPurchaseEffects(p) {
  // رجوع أرصدة المخزون وحركات الوارد بتاعة الفاتورة دي
  p.lines.forEach(l => {
    const item = ITEMS.find(i => i.name.toLowerCase() === (l.itemName || '').toLowerCase());
    if (item && l.qty > 0) item.balance = Math.max(0, item.balance - l.qty);
  });
  MOVEMENTS = MOVEMENTS.filter(m => !(m.type === 'purchase' && m.notes === 'فاتورة شراء #' + p.id));
  // رجوع حساب المورد
  if (p.supplierName) {
    const s = SUPPLIERS.find(x => x.name.toLowerCase() === p.supplierName.toLowerCase());
    if (s) {
      s.totalDue -= p.total;
      s.totalPaid -= p.paid;
      if (s.totalDue < 0) s.totalDue = 0;
      if (s.totalPaid < 0) s.totalPaid = 0;
      s.balance = s.totalDue - s.totalPaid;
    }
  }
  // شيل مصروف الدفعة لو لسه في حسابات اليوم الحالي
  EXPENSES = EXPENSES.filter(e => e.desc !== 'دفعة فاتورة شراء #' + p.id);
}

// تطبيق آثار فاتورة شراء (مخزون + مورد + مصروف الدفعة بالتاريخ)
function applyPurchaseEffects(purchaseId, lines, total, paid, supplierName) {
  // تحديث المخزون + تسجيل حركات وارد (للأصناف الموجودة فقط)
  lines.forEach(l => {
    const item = ITEMS.find(i => i.name.toLowerCase() === l.itemName.toLowerCase());
    if (item) {
      recordMovement(item.id, 'purchase', l.qty, 'purchase', 'فاتورة شراء #' + purchaseId);
      if (l.costPrice > 0) item.costPrice = l.costPrice;
    }
  });
  // تحديث حساب المورد (لو موجود بالاسم)
  if (supplierName) {
    const s = SUPPLIERS.find(x => x.name.toLowerCase() === supplierName.toLowerCase());
    if (s) {
      s.totalDue += total;
      if (paid > 0) { s.totalPaid += paid; }
      s.balance = s.totalDue - s.totalPaid;
    }
  }
  // تسجيل المدفوع كمصروف — بالتاريخ عشان ماتقعش من الحسابات بعد الريفريش
  if (paid > 0) {
    EXPENSES.push({ id: Date.now(), amount: paid, category: 'purchase', desc: 'دفعة فاتورة شراء #' + purchaseId, date: nowDateStr(), time: nowTimeStr() });
  }
}

// ===== المبيعات =====
function renderSales() {
  const todaySales = SALES.filter(s => s.date === nowDateStr());
  const totalSales = todaySales.reduce((s, x) => s + x.total, 0);
  const totalProfit = todaySales.reduce((s, x) => s + x.profit, 0);
  const totalCost = todaySales.reduce((s, x) => s + x.cost, 0);

  document.getElementById('salesSummary').innerHTML = `
    <div class="label">إجمالي مبيعات اليوم</div>
    <div class="value">${fmtMoney(totalSales)}</div>
    <div class="profit">ربح متوقع: ${fmtMoney(totalProfit)} (تكلفة البضاعة: ${fmtMoney(totalCost)})</div>
  `;
  document.getElementById('salesCount').textContent = todaySales.length;

  document.getElementById('salesList').innerHTML = todaySales.length === 0
    ? '<div class="alert-card" style="background:var(--surface)">لا توجد مبيعات اليوم</div>'
    : todaySales.map(s => {
        // لو بيع متعدد البنود
        if (s.lines && s.lines.length > 0) {
          const itemsSummary = s.lines.map(l => `${l.itemName} (${fmtQty(l.qty)})`).join('، ');
          return `<div class="sale-item ${s.paymentType === 'credit' ? 'credit' : ''}">
            <div style="font-size:24px">🛒</div>
            <div class="sale-item-info-text">
              <div class="sale-item-name">${s.lines.length} صنف: ${itemsSummary}</div>
              <div class="sale-item-sub">${s.paymentType === 'cash' ? '💵 نقدي' : '🧾 آجل'}${s.customer ? ' | ' + s.customer : ''} | ${s.time}</div>
              <div class="sale-item-profit">ربح: ${fmtMoney(s.profit)}</div>
            </div>
            <div style="text-align:left">
              <div class="sale-item-amount">${fmtMoney(s.total)}</div>
              <button class="edit-icon-btn" onclick="deleteSale(${s.id})" title="حذف" style="width:28px;height:28px;border-radius:6px;margin-top:4px">🗑️</button>
            </div>
          </div>`;
        }
        // بيع بند واحد (نسخة قديمة)
        const item = s.itemId ? ITEMS.find(i => i.id === s.itemId) : null;
        const itemName = s.itemName || (item ? item.name : 'صنف');
        const itemImg = item ? (item.image ? `<img class="item-img-preview" src="${item.image}" style="width:32px;height:32px">` : item.emoji) : '📦';
        return `<div class="sale-item ${s.paymentType === 'credit' ? 'credit' : ''}">
          <div style="font-size:24px">${itemImg}</div>
          <div class="sale-item-info-text">
            <div class="sale-item-name">${itemName}</div>
            <div class="sale-item-sub">${fmtQty(s.qty)} × ${fmtMoney(s.unitPrice)} | ${s.paymentType === 'cash' ? '💵 نقدي' : '🧾 آجل'}${s.customer ? ' | ' + s.customer : ''} | ${s.time}</div>
            <div class="sale-item-profit">ربح: ${fmtMoney(s.profit)}</div>
          </div>
          <div style="text-align:left">
            <div class="sale-item-amount">${fmtMoney(s.total)}</div>
            <button class="edit-icon-btn" onclick="deleteSale(${s.id})" title="حذف" style="width:28px;height:28px;border-radius:6px;margin-top:4px">🗑️</button>
          </div>
        </div>`;
      }).join('');
}

function openNewSale() {
  saleLines = [];
  document.getElementById('salePaymentType').value = 'cash';
  document.getElementById('saleCustomer').value = '';
  document.getElementById('saleNotes').value = '';
  addSaleLine();
  document.getElementById('saleModalOverlay').classList.remove('hidden');
}
function closeSaleModal() { document.getElementById('saleModalOverlay').classList.add('hidden'); saleLines = []; }

function addSaleLine() {
  saleLines.push({ itemName: '', qty: 1, unitPrice: 0 });
  renderSaleLines();
}
function removeSaleLine(idx) { saleLines.splice(idx, 1); renderSaleLines(); }
function updateSaleLine(idx, field, value) {
  if (field === 'itemName') {
    saleLines[idx].itemName = value;
  } else {
    saleLines[idx][field] = parseFloat(value) || 0;
  }
  const subtotal = saleLines[idx].qty * saleLines[idx].unitPrice;
  const subEl = document.querySelector(`#saleLinesContainer .purchase-line:nth-child(${idx + 1}) .purchase-line-sub span`);
  if (subEl) subEl.textContent = `الإجمالي الفرعي: ${fmtMoney(subtotal)}`;
  calcSaleTotal();
}

function renderSaleLines() {
  const container = document.getElementById('saleLinesContainer');
  container.innerHTML = saleLines.map((line, idx) => {
    const subtotal = line.qty * line.unitPrice;
    return `<div class="purchase-line">
      <div class="purchase-line-row">
        <input type="text" placeholder="اكتب اسم الصنف" value="${line.itemName || ''}" oninput="updateSaleLine(${idx},'itemName',this.value)">
        <input type="number" placeholder="كمية" value="${line.qty}" min="0" oninput="updateSaleLine(${idx},'qty',this.value)">
        <input type="number" placeholder="سعر بيع" value="${line.unitPrice}" min="0" oninput="updateSaleLine(${idx},'unitPrice',this.value)">
      </div>
      <div class="purchase-line-sub"><span>الإجمالي الفرعي: ${fmtMoney(subtotal)}</span><button class="purchase-line-del" onclick="removeSaleLine(${idx})">🗑️</button></div>
    </div>`;
  }).join('');
  calcSaleTotal();
}

function calcSaleTotal() {
  const total = saleLines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
  let cost = 0;
  saleLines.forEach(l => {
    const item = ITEMS.find(i => i.name.toLowerCase() === (l.itemName || '').toLowerCase());
    if (item) cost += l.qty * item.costPrice;
  });
  const profit = total - cost;
  document.getElementById('saleTotal').textContent = fmtMoney(total);
  document.getElementById('saleProfit').textContent = fmtMoney(profit);
  document.getElementById('saleProfit').style.color = profit >= 0 ? 'var(--in-stock)' : 'var(--expense)';
}

function confirmSale() {
  const validLines = saleLines.filter(l => l.itemName && l.itemName.trim() && l.qty > 0);
  if (validLines.length === 0) { showToast('أضف صنفاً واحداً على الأقل'); return; }
  const paymentType = document.getElementById('salePaymentType').value;
  const customer = document.getElementById('saleCustomer').value.trim();
  const notes = document.getElementById('saleNotes').value.trim();
  const saleId = nextSaleId++;
  let totalAll = 0, costAll = 0;
  const linesData = [];

  validLines.forEach(l => {
    const name = l.itemName.trim();
    const item = ITEMS.find(i => i.name.toLowerCase() === name.toLowerCase());
    if (item && l.qty > item.balance) { showToast(`الكمية أكبر من المتاح لـ ${name} (${fmtQty(item.balance)})`); return; }
    const total = l.qty * l.unitPrice;
    const cost = item ? l.qty * item.costPrice : 0;
    const profit = total - cost;
    totalAll += total;
    costAll += cost;
    linesData.push({ itemId: item ? item.id : null, itemName: name, qty: l.qty, unitPrice: l.unitPrice, total, cost, profit, unit: item ? item.unit : 'قطعة' });
    // خصم من المخزون
    if (item) recordMovement(item.id, 'withdrawal', l.qty, 'sale', 'بيع #' + saleId);
  });

  if (linesData.length === 0) return;

  const profitAll = totalAll - costAll;
  // تسجيل البيع
  SALES.unshift({
    id: saleId, lines: linesData, total: totalAll, cost: costAll, profit: profitAll,
    paymentType, customer, date: nowDateStr(), time: nowTimeStr(), notes,
  });

  // إضافة إيراد (النقدي فقط)
  if (paymentType === 'cash') {
    // النسبة التلقائية للخزنة
    if (reserveSettings.autoPercent > 0) {
      const autoAmount = Math.round(totalAll * reserveSettings.autoPercent / 100);
      if (autoAmount > 0) {
        cashReserve += autoAmount;
        reserveLog.unshift({ id: Date.now(), type: 'add', amount: autoAmount, balance: cashReserve, date: nowDateStr(), time: nowTimeStr(), auto: true });
      }
    }
    REVENUES.push({
      id: Date.now(), amount: totalAll,
      desc: `بيع #${saleId} (${linesData.length} صنف)`,
      time: nowTimeStr(),
    });
  }

  saveData();
  showToast(`تم البيع: ${fmtMoney(totalAll)} (ربح: ${fmtMoney(profitAll)})`);
  closeSaleModal();
  renderSales(); renderInventory(); renderDashboard(); renderAccounts();
}

// ===== سجل الحركة =====
function setMovementFilter(f, btn) {
  currentMovementFilter = f;
  btn.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderMovementsLog();
}

function renderMovementLogItem(m) {
  const item = ITEMS.find(i => i.id === m.itemId);
  const itemName = item ? item.name : 'صنف محذوف';
  const typeInfo = MOVEMENT_TYPES[m.type] || { label: m.type, inflow: true };
  const typeCls = m.isReversed ? 'reversed' : (typeInfo.inflow ? 'inflow' : 'outflow');
  return `<div class="movement-log-item">
    <div class="mlog-header">
      <div class="mlog-item-name">${item ? item.emoji : ''} ${itemName}</div>
      <span class="mlog-type ${typeCls}">${typeInfo.label}${m.isReversed ? ' (ملغاة)' : ''}</span>
    </div>
    <div class="mlog-balance">الكمية: ${fmtQty(m.qty)} | الرصيد: ${fmtQty(m.balanceBefore)} ← ${fmtQty(m.balanceAfter)}</div>
    <div class="mlog-time">📅 ${m.date} 🕐 ${m.time} ${m.notes ? '| ' + m.notes : ''}</div>
    ${!m.isReversed ? `<div class="mlog-actions"><button class="mlog-reverse-btn" onclick="reverseMovement(${m.id})">↩ إلغاء الحركة</button></div>` : ''}
  </div>`;
}

function renderMovementsLog() {
  let movements = MOVEMENTS;
  if (currentMovementFilter !== 'all') {
    movements = movements.filter(m => m.type === currentMovementFilter);
  }
  document.getElementById('movementsLogList').innerHTML = movements.length === 0
    ? '<div class="alert-card" style="background:var(--surface)">لا توجد حركات</div>'
    : movements.map(renderMovementLogItem).join('');
}

function reverseMovement(id) {
  const m = MOVEMENTS.find(x => x.id === id);
  if (!m) return;
  if (m.isReversed) { showToast('الحركة ملغاة بالفعل'); return; }
  if (!confirm('هل تريد إلغاء هذه الحركة؟\nسيتم إنشاء حركة عكسية.')) return;
  const item = ITEMS.find(i => i.id === m.itemId);
  if (!item) { showToast('الصنف غير موجود'); return; }
  const reverseDelta = MOVEMENT_TYPES[m.type].inflow ? -m.qty : m.qty;
  const newBalance = Math.max(0, item.balance + reverseDelta);
  MOVEMENTS.unshift({
    id: nextMovementId++,
    itemId: m.itemId,
    type: 'reversal',
    qty: m.qty,
    balanceBefore: item.balance,
    balanceAfter: newBalance,
    date: nowDateStr(),
    time: nowTimeStr(),
    source: 'reversal',
    isReversed: false,
    notes: 'إلغاء الحركة #' + m.id,
  });
  item.balance = newBalance;
  // لو الحركة الملغاة كانت سحب يدوي → نزّل الكمية من رف المحل
  if (m.type === 'withdrawal' && m.source !== 'sale') shopRemove(m.itemId, m.qty);
  m.isReversed = true;
  saveData();
  showToast('تم إلغاء الحركة');
  renderMovementsLog();
  if (currentDetailItemId === item.id) openItemDetail(item.id);
  renderInventory(); renderDashboard(); renderRestock();
}

// ===== التقارير =====
function setReportPeriod(p, btn) {
  currentReportPeriod = p;
  btn.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderReports();
}

function renderReports() {
  // رسم بياني: آخر 7 أيام
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const dateStr = d.toISOString().slice(0, 10);
    let rev = 0, exp = 0;
    if (i === 0) { rev = REVENUES.reduce((s, r) => s + r.amount, 0); exp = EXPENSES.reduce((s, e) => s + e.amount, 0); }
    const hist = HISTORY.find(h => h.date === dateStr);
    if (hist) { rev = hist.rev; exp = hist.exp; }
    days.push({ label: d.toLocaleDateString('ar-EG', { weekday: 'short' }), rev, exp });
  }
  const maxVal = Math.max(...days.flatMap(d => [d.rev, d.exp]), 100);
  document.getElementById('chartContainer').innerHTML = days.map(d => `
    <div class="chart-bar-group">
      <div class="chart-bars">
        <div class="chart-bar rev" style="height:${(d.rev / maxVal) * 140}px" title="إيراد: ${fmtMoney(d.rev)}"></div>
        <div class="chart-bar exp" style="height:${(d.exp / maxVal) * 140}px" title="مصروف: ${fmtMoney(d.exp)}"></div>
      </div>
      <div class="chart-label">${d.label}</div>
    </div>
  `).join('');

  // إحصائيات
  const activeItems = ITEMS.filter(i => i.status === 'active');
  const totalQty = activeItems.reduce((s, i) => s + i.balance, 0);
  const invValue = activeItems.reduce((s, i) => s + i.balance * i.costPrice, 0);
  const lowItems = activeItems.filter(i => i.balance > 0 && i.balance <= i.minThreshold);
  const outItems = activeItems.filter(i => i.balance <= 0);
  document.getElementById('reportStatsGrid').innerHTML = `
    <div class="stat-card stat-active"><div class="stat-value">${activeItems.length}</div><div class="stat-label">أصناف نشطة</div></div>
    <div class="stat-card stat-qty"><div class="stat-value">${fmtNumber(totalQty)}</div><div class="stat-label">إجمالي الكميات</div></div>
    <div class="stat-card stat-revenue"><div class="stat-value">${fmtMoney(invValue)}</div><div class="stat-label">قيمة المخزون</div></div>
    <div class="stat-card stat-low"><div class="stat-value">${lowItems.length}</div><div class="stat-label">ناقص</div></div>
  `;

  // أكثر 10 حركة
  const topMoving = activeItems.sort((a, b) => b.withdrawalCount - a.withdrawalCount).slice(0, 10);
  document.getElementById('topMovingReport').innerHTML = topMoving.map((i, idx) => {
    const rankCls = idx === 0 ? 'gold' : idx === 1 ? 'silver' : idx === 2 ? 'bronze' : '';
    return `<div class="top-moving-item"><div class="rank-badge ${rankCls}">${idx + 1}</div><div style="flex:1"><div style="font-weight:700;font-size:14px">${i.emoji} ${i.name}</div><div style="font-size:11px;color:var(--text-secondary)">${i.withdrawalCount} سحبة</div></div></div>`;
  }).join('');

  // الأصناف الراكدة
  const idleItems = activeItems.filter(i => i.lastMovementDays >= 30).sort((a, b) => a.lastMovementDays - b.lastMovementDays);
  document.getElementById('idleReport').innerHTML = idleItems.length === 0
    ? '<div class="alert-card" style="background:var(--surface)">لا توجد أصناف راكدة</div>'
    : idleItems.map(i => `<div class="top-moving-item"><div class="rank-badge" style="background:var(--stopped)">⏸</div><div style="flex:1"><div style="font-weight:700;font-size:14px">${i.emoji} ${i.name}</div><div style="font-size:11px;color:var(--text-secondary)">راكد منذ ${i.lastMovementDays >= 9999 ? 'بدون حركة' : i.lastMovementDays + ' يوم'}</div></div></div>`).join('');
}

// ===== النسخ الاحتياطي والتصدير =====
function downloadFile(filename, content, type = 'text/plain') {
  // نسخة الـ APK: حفظ الملف في مجلد التنزيلات عبر جسر الأندرويد
  // (الـ Blob مش بينزل جوا WebView فبنبوت الجسر LuluAndroid.save)
  if (window.LuluAndroid && window.LuluAndroid.save) {
    window.LuluAndroid.save(filename, btoa(unescape(encodeURIComponent(String(content)))));
    return;
  }
  const blob = new Blob([content], { type: type + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportJSON() {
  const data = {
    meta: { app: 'إدارة وتوجيه المحل', version: '1.1.0', date: new Date().toISOString() },
    items: ITEMS,
    suppliers: SUPPLIERS,
    purchases: PURCHASES,
    movements: MOVEMENTS,
    shop: SHOP,
    barrels: BARRELS,
    revenues: REVENUES,
    expenses: EXPENSES,
    sales: SALES,
    counters: { nextMovementId, nextSaleId, nextSupplierId, nextPurchaseId },
  };
  downloadFile('lulu_backup_' + nowDateStr() + '.json', JSON.stringify(data, null, 2), 'application/json');
  showToast('تم تحميل النسخة الاحتياطية');
}

function importJSON() {
  document.getElementById('importFileInput').click();
}

function handleImportFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!confirm('سيتم استبدال كل البيانات الحالية بالنسخة الاحتياطية. متابعة؟')) return;
      if (data.items) ITEMS = data.items;
      if (data.suppliers) SUPPLIERS = data.suppliers;
      if (data.purchases) PURCHASES = data.purchases;
      if (data.movements) MOVEMENTS = data.movements;
      if (data.shop) SHOP = data.shop;
      else SHOP = []; // نسخة قديمة بدون رف محل → نبنيه من الحركات بعدين
      if (data.barrels) BARRELS = data.barrels;
      if (data.revenues) REVENUES = data.revenues;
      if (data.expenses) EXPENSES = data.expenses;
      if (data.sales) SALES = data.sales;
      if (data.counters) {
        nextMovementId = data.counters.nextMovementId || 1;
        nextSaleId = data.counters.nextSaleId || 1;
        nextSupplierId = data.counters.nextSupplierId || 1;
        nextPurchaseId = data.counters.nextPurchaseId || 1;
      }
      if (!data.shop && MOVEMENTS.length) {
        const map = {};
        MOVEMENTS.forEach(m => {
          if (m.type === 'withdrawal' && m.source !== 'sale' && !m.isReversed && ITEMS.some(i => i.id === m.itemId)) {
            map[m.itemId] = (map[m.itemId] || 0) + (m.qty || 0);
          }
        });
        SHOP = Object.keys(map).map(k => ({ itemId: Number(k), qty: map[k], lastDate: '', lastTime: '' }));
      }
      saveData();
      showToast('تمت الاستعادة بنجاح');
      renderDashboard(); renderInventory(); renderRestock(); renderAccounts(); renderSuppliers(); renderPurchases(); renderSales();
    } catch (err) {
      showToast('ملف غير صالح');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function exportCSV(type) {
  let csv = '', filename = '';
  const BOM = '\uFEFF';
  if (type === 'items') {
    csv = 'الاسم,التصنيف,الوحدة,الرصيد,الحد الأدنى,المستهدف,سعر التكلفة,الحالة,عدد السحب\n';
    ITEMS.forEach(i => { csv += `${i.name},${getCategoryLabel(i.category)},${i.unit},${i.balance},${i.minThreshold},${i.targetQty},${i.costPrice},${i.status === 'active' ? 'شغال' : 'متوقف'},${i.withdrawalCount}\n`; });
    filename = 'items_' + nowDateStr() + '.csv';
  } else if (type === 'movements') {
    csv = 'التاريخ,الساعة,الصنف,النوع,الكمية,قبل,بعد,المصدر,ملاحظات\n';
    MOVEMENTS.forEach(m => {
      const item = ITEMS.find(i => i.id === m.itemId);
      const tInfo = MOVEMENT_TYPES[m.type] || { label: m.type };
      csv += `${m.date},${m.time},${item ? item.name : 'محذوف'},${tInfo.label},${m.qty},${m.balanceBefore},${m.balanceAfter},${m.source},${m.notes || ''}\n`;
    });
    filename = 'movements_' + nowDateStr() + '.csv';
  } else if (type === 'accounts') {
    csv = 'التاريخ,الإيرادات,المصروفات,الصافي\n';
    HISTORY.forEach(h => { csv += `${h.date},${h.rev},${h.exp},${h.net}\n`; });
    const todayRev = REVENUES.reduce((s, r) => s + r.amount, 0);
    const todayExp = EXPENSES.reduce((s, e) => s + e.amount, 0);
    csv += `${nowDateStr()},${todayRev},${todayExp},${todayRev - todayExp}\n`;
    filename = 'accounts_' + nowDateStr() + '.csv';
  } else if (type === 'suppliers') {
    csv = 'الاسم,الهاتف,العنوان,مستحق,مدفوع,الرصيد\n';
    SUPPLIERS.forEach(s => { csv += `${s.name},${s.phone || ''},${s.address || ''},${s.totalDue},${s.totalPaid},${s.balance}\n`; });
    filename = 'suppliers_' + nowDateStr() + '.csv';
  }
  downloadFile(filename, BOM + csv, 'text/csv');
  showToast('تم تحميل ملف CSV');
}

// ===== تحديث كامل =====
function refreshAll() { renderDashboard(); renderInventory(); renderRestock(); renderAccounts(); showToast('تم التحديث'); }


// ===== تسجيل الدخول + إعداد المحل =====
function loadUserSession() {
  const u = localStorage.getItem('currentUser');
  const s = localStorage.getItem('storeProfile');
  if (u) currentUser = JSON.parse(u);
  if (s) storeProfile = JSON.parse(s);
  loadCloudAuth(); // جلسة المزامنة السحابية
}

function saveUserSession() {
  if (currentUser) localStorage.setItem('currentUser', JSON.stringify(currentUser));
  else localStorage.removeItem('currentUser');
  if (storeProfile) localStorage.setItem('storeProfile', JSON.stringify(storeProfile));
  // تعديلات الملف (اسم المحل/العملة...) تتزامن كمان
  scheduleCloudSync();
}

function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
}

// كشف التشغيل كتطبيق مثبت (PWA)
function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

// كشف التشغيل من داخل تطبيق الأندرويد (الغلاف LuluStoreApp)
function isApkApp() {
  return /LuluStoreApp/i.test(navigator.userAgent);
}

// تحديد الشاشة الأولى المناسبة
function initApp() {
  loadUserSession();
  // مسح المفتاح القديم عمداً: النسخ القديمة (1.2.0) كانت تكتب appInstalled=1
  // فكانت الأجهزة القديمة (خاصة الموبايل) بتتخطى صفحة التنزيل وبتفتح التطبيق مباشرة
  localStorage.removeItem('appInstalled');
  // نسخة الـ APK (غلاف أندرويد): بتفتح أحدث نسخة من الويب مباشرة → اعتبر التنزيل تم
  // أو لو شغال كتطبيق مثبت (PWA من الشاشة الرئيسية)
  if (isApkApp() || isStandalone()) localStorage.setItem('appDownloaded_v2', '1');
  // عند أول فتح في standalone mode (تثبيت جديد للـ PWA):
  // مسح currentUser و storeProfile من زيارة سابقة للموقع لإجبار تسجيل دخول جديد
  // هذا يضمن أن المستخدم يجب أن يسجل دخول عند فتح التطبيق المثبّت لأول مرة
  const _standalone = isApkApp() || isStandalone();
  if (_standalone && localStorage.getItem('standaloneFirstLaunch_v1') !== '1') {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('storeProfile');
    localStorage.setItem('standaloneFirstLaunch_v1', '1');
    currentUser = null;
    storeProfile = null;
  }
  // خطوة التنزيل الإجبارية: المستخدم ينزّل التطبيق أولاً
  // مفتاح جديد (appDownloaded_v2) عمداً — النسخ القديمة عمرها ما كتبته فالموبايل هيشوف صفحة التنزيل
  if (localStorage.getItem('appDownloaded_v2') !== '1') {
    showDownloadScreen();
    return;
  }
  // إذا لم يسجل دخول → شاشة تسجيل الدخول
  if (!currentUser) {
    showAuthScreen();
    return;
  }
  // جلسة سابقة + حساب متزامن: هات أحدث نسخة من السحابة (تعديلات الأجهزة التانية بتنزل عند الفتح)
  if (typeof cloudAuth !== 'undefined' && cloudAuth) cloudBootAfterStart();
  // إذا سجل دخول ولم يُعد المحل → شاشة إعداد المحل
  if (!storeProfile) {
    showSetupScreen();
    return;
  }
  // افتح التطبيق - استرجاع الصفحة المحفوظة أو dashboard
  const lastScreen = localStorage.getItem('lastScreen');
  if (lastScreen && PERSIST_SCREENS.includes(lastScreen)) {
    showScreen(lastScreen);
  } else {
    showScreen('dashboard');
  }
  updateUserAvatar();
  updateShopAvatar();
}

// شاشة تنزيل التطبيق
function showDownloadScreen() {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById('screen-download').classList.remove('hidden');
  // رابط APK: على دومين الموقع الرسمي نستخدم نسخة الدومين نفسه (أسرع)، وغير ذلك نسخة GitHub Releases
  const apkBtn = document.getElementById('apkDownloadBtn');
  if (apkBtn) {
    apkBtn.href = apkDownloadUrl();
  }
  // لو مفيش دعم تثبيت تلقائي في المتصفح → اعرض تعليمات التثبيت اليدوي
  setTimeout(() => {
    if (!deferredPWAInstall) {
      const hint = document.getElementById('installHint');
      if (hint) hint.style.display = 'block';
    }
  }, 1200);
}

// رابط تنزيل ملف الـ APK
function apkDownloadUrl() {
  const onOptiDomain = location.hostname.includes('optigroup') || location.hostname.includes('opti-group');
  return onOptiDomain
    ? '/mokhazny.apk'
    : 'https://github.com/mohamedelnoss89/lulu-islamic-app/releases/download/apk-latest/mokhazny.apk';
}

// المتابعة بدون تثبيت (للمتصفحات غير الداعمة)
function skipInstall() {
  localStorage.setItem('appDownloaded_v2', '1');
  initApp();
}

function showAuthScreen() {
  userDataImage = null;
  document.getElementById('authImagePreview').src = '';
  document.getElementById('authImagePreview').style.display = 'none';
  document.getElementById('authImagePlaceholder').style.display = 'flex';
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('regName').value = '';
  document.getElementById('regEmail').value = '';
  document.getElementById('regPassword').value = '';
  document.getElementById('regPhone').value = '';
  switchAuthTab('login');
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById('screen-auth').classList.remove('hidden');
}

function handleAuthImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('اختر ملف صورة'); return; }
  compressImageFile(file, (dataUrl) => {
    if (dataUrl.length > 2.8 * 1024 * 1024) { showToast('الصورة كبيرة جداً — جرّب صورة أصغر'); return; }
    userDataImage = dataUrl;
    const img = document.getElementById('authImagePreview');
    img.src = userDataImage;
    img.style.display = 'block';
    document.getElementById('authImagePlaceholder').style.display = 'none';
  });
}

// ===== حسابات المستخدمين (متزامنة على كل الأجهزة) =====
// التسجيل والدخول بيتعملوا عبر السيرفر (/api/users) — عشان نفس الحساب يشتغل من أي موبايل
// ولو السيرفر مش متاح (نت فاصل) بنرجع للحسابات المحفوظة على الجهاز نفسه
function getRegisteredUsers() {
  try { return JSON.parse(localStorage.getItem('lulu_users')) || []; } catch (e) { return []; }
}
function saveRegisteredUsers(users) { localStorage.setItem('lulu_users', JSON.stringify(users)); }

// استدعاء سيرفر الحسابات — بيرجع null لو السيرفر مش متاح
async function apiUsers(action, payload) {
  try {
    const res = await fetch('/api/users', {
      method: action === 'list' ? 'GET' : 'POST',
      headers: action === 'list' ? {} : { 'Content-Type': 'application/json' },
      body: action === 'list' ? undefined : JSON.stringify(Object.assign({ action }, payload || {}))
    });
    if (!res.ok) return { ok: false, error: 'http-' + res.status };
    return await res.json();
  } catch (e) { return null; } // فشل شبكة → fallback محلي
}

// تشفير كلمة السر (SHA-256) قبل إرسالها — كلمة السر نفسها عمرها ما بتتخزن أو تتبعت نص واضح
async function hashPw(pw) {
  try {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lulu::v1::' + pw));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) {}
  return null;
}

function upsertLocalUser(rec) {
  const users = getRegisteredUsers().filter(u => (u.email || '').toLowerCase() !== (rec.email || '').toLowerCase());
  // الصور الكبيرة (dataURL) مش بتتخزن في الكاش المحلي عشان المساحة — الصورة بتفضل على الجهاز اللي اتعملت فيه
  const clean = Object.assign({}, rec);
  if (clean.image && clean.image.startsWith('data:') && clean.image.length > 40000) delete clean.image;
  users.push(clean);
  saveRegisteredUsers(users);
}

function switchAuthTab(mode) {
  document.getElementById('authLoginForm').classList.toggle('hidden', mode !== 'login');
  document.getElementById('authRegisterForm').classList.toggle('hidden', mode !== 'register');
  document.getElementById('tab-login').classList.toggle('active', mode === 'login');
  document.getElementById('tab-register').classList.toggle('active', mode === 'register');
}

async function doLogin() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  if (!email) { showToast('أدخل البريد الإلكتروني'); return; }
  if (!password) { showToast('أدخل كلمة السر'); return; }
  const h = await hashPw(password);

  // 1) الدخول من السحابة (بيخلي الحساب يشتغل من أي موبايل)
  if (h) {
    const r = await apiUsers('login', { email, pwHash: h });
    if (r && r.ok && r.user) {
      currentUser = { name: r.user.name, email: r.user.email, phone: r.user.phone || '', image: r.user.image || '', loginTime: new Date().toISOString() };
      upsertLocalUser({ name: r.user.name, email: r.user.email, pwHash: h, phone: r.user.phone || '', image: r.user.image || '' });
      saveUserSession();
      updateUserAvatar(); updateShopAvatar();
      showToast('مرحباً ' + r.user.name);
      initApp();
      // جلب بيانات المحل من السحابة — نفس البيانات على أي جهاز
      cloudAfterLogin(email, r.token);
      return;
    }
    if (r && r.error === 'bad-credentials') {
      // ممكن يكون حساب قديم اتسجل على الجهاز ده قبل التحديث — نجرب المحلي تحت
    }
  }

  // 2) الدخول المحلي (حسابات قديمة أو بدون نت)
  const users = getRegisteredUsers();
  const user = users.find(u => (u.email || '').toLowerCase() === email);
  const okLocal = user && ((user.password !== undefined && user.password === password) || (h && user.pwHash === h));
  if (!okLocal) { showToast('البريد الإلكتروني أو كلمة السر غير صحيحة'); return; }

  // ترقية الحساب القديم (كلمة سر ظاهرة) للسحابة بشكل مشفر — عشان يشتغل من أي موبايل كمان
  try {
    if (h && user.password !== undefined) {
      const reg = await apiUsers('register', { name: user.name, email, pwHash: h, phone: user.phone || '', createdAt: user.createdAt });
      if (reg && reg.ok) {
        upsertLocalUser({ name: user.name, email, pwHash: h, phone: user.phone || '', image: user.image || '' });
        showToast('الحساب اتحدث — هيشتغل من أي موبايل من دلوقتي');
      }
    }
  } catch (e) {}

  currentUser = { name: user.name, email: user.email, phone: user.phone || '', image: user.image || '', loginTime: new Date().toISOString() };
  saveUserSession();
  updateUserAvatar(); updateShopAvatar();
  showToast('مرحباً ' + user.name);
  initApp();
}

// تسجيل حساب جديد — بيتسجل في السحابة فبيشتغل من أي موبايل
async function doRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const phone = document.getElementById('regPhone').value.trim();
  if (!name) { showToast('أدخل الاسم'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('أدخل بريد إلكتروني صحيح'); return; }
  if (!password || password.length < 4) { showToast('كلمة السر: 4 حروف على الأقل'); return; }
  if (!phone) { showToast('أدخل رقم الهاتف'); return; }

  const h = await hashPw(password);
  let cloudOK = false;
  let lastRegToken = null;

  if (h) {
    const r = await apiUsers('register', { name, email, pwHash: h, phone, createdAt: new Date().toISOString() });
    if (r && r.ok) { cloudOK = true; lastRegToken = r.token || null; }
    else if (r && r.error === 'email-exists') { showToast('البريد الإلكتروني مسجل بالفعل - سجل دخول'); return; }
  }

  // حفظ محلي دائماً (كاش للعمل بدون نت + التوافق مع النسخ القديمة)
  const users = getRegisteredUsers();
  if (users.some(u => (u.email || '').toLowerCase() === email) && !cloudOK) { showToast('البريد الإلكتروني مسجل بالفعل - سجل دخول'); return; }
  const rec = { name, email, phone, createdAt: new Date().toISOString(), image: userDataImage || '' };
  if (h) rec.pwHash = h; else rec.password = password; // بدون crypto → نفس سلوك النسخ القديمة محلياً
  upsertLocalUser(rec);

  currentUser = { name, email, phone, image: userDataImage || '', loginTime: new Date().toISOString() };
  saveUserSession();
  showToast(cloudOK ? 'تم إنشاء الحساب — يشتغل من أي موبايل بنفس الإيميل وكلمة السر' : 'تم إنشاء الحساب: ' + name);
  initApp();
  // رفع بيانات الجهاز للسحابة — أول مزامنة للحساب
  if (cloudOK && lastRegToken) cloudAfterLogin(email, lastRegToken);
}

// ===== مزامنة بيانات المحل السحابية =====
// نفس البيانات (أصناف/مخزون/خزنة/مشتريات/حسابات/سجل/صور المنتجات) تتخزن في السحابة
// عشان أي جهاز يسجل دخول بنفس الحساب يلاقي نفس البيانات بالظبط
// آخر جهاز يعدّل هو المحفوظ، والمزامنة بتحصل تلقائي بعد كل تعديل بثانيتين
const CLOUD_AUTH_KEY = 'lulu_cloud_auth';
let cloudAuth = null; // { email, token }
let cloudSyncTimer = null;
let cloudImgTimer = null;
let cloudDirty = false;
let cloudImgQueue = {}; // key -> dataUrl (أو null للحذف)
let cloudImgSha = {}; // key -> sha المتزامن (عشان ما ننزلش الصور اللي موجودة أصلًا)
let cloudSyncBusy = false;
let cloudImgBusy = false;
let lastSyncAt = null; // آخر مرة نجح فيها رفع/تنزيل

function loadCloudAuth() {
  try { cloudAuth = JSON.parse(localStorage.getItem(CLOUD_AUTH_KEY)) || null; } catch (e) { cloudAuth = null; }
  try { cloudImgSha = JSON.parse(localStorage.getItem('lulu_img_sha')) || {}; } catch (e) { cloudImgSha = {}; }
}
function saveCloudAuth() {
  if (cloudAuth) localStorage.setItem(CLOUD_AUTH_KEY, JSON.stringify(cloudAuth));
  else localStorage.removeItem(CLOUD_AUTH_KEY);
}
function saveCloudImgSha() { try { localStorage.setItem('lulu_img_sha', JSON.stringify(cloudImgSha)); } catch (e) {} }

// استدعاء سيرفر البيانات — بيرجع null لو الشبكة فاصلة
async function apiData(action, payload) {
  try {
    const res = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.assign({ action }, payload || {}))
    });
    if (!res.ok) return { ok: false, error: 'http-' + res.status };
    return await res.json();
  } catch (e) { return null; }
}

// نفس البيانات اللي بتتحفظ محليًا هي اللي بترفع للسحابة (بدون صور المنتجات — الصور ليها مكان لوحدها)
function buildDataPayload() {
  const itemsToSave = ITEMS.map(i => {
    if (i.image) { const c = Object.assign({}, i); delete c.image; c.hasImage = true; return c; }
    return i;
  });
  return {
    profile: storeProfile ? { name: storeProfile.name, businessType: storeProfile.businessType, currency: storeProfile.currency, phone: storeProfile.phone || '', createdAt: storeProfile.createdAt } : null,
    items: itemsToSave,
    suppliers: SUPPLIERS,
    purchases: PURCHASES,
    movements: MOVEMENTS,
    shop: SHOP,
    barrels: BARRELS,
    revenues: REVENUES,
    expenses: EXPENSES,
    sales: SALES,
    cashReserve: cashReserve,
    reserveLog: reserveLog,
    reserveSettings: reserveSettings,
    history: HISTORY,
    counters: { nextMovementId, nextSaleId, nextSupplierId, nextPurchaseId },
  };
}

// الجدولة: أي تعديل محلي → رفع تلقائي للسحابة بعد ثانيتين
function scheduleCloudSync() {
  if (!cloudAuth) return;
  cloudDirty = true;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(cloudPushNow, 2000);
}

// الرفع الفعلي للسحابة
async function cloudPushNow(silent) {
  if (!cloudAuth || !cloudDirty) return;
  if (cloudSyncBusy) { scheduleCloudSync(); return; }
  cloudSyncBusy = true;
  try {
    const r = await apiData('push', {
      email: cloudAuth.email,
      token: cloudAuth.token,
      data: JSON.stringify(buildDataPayload()),
      updated: new Date().toISOString()
    });
    if (r && r.ok) {
      cloudDirty = false;
      lastSyncAt = new Date();
      updateCloudSyncUI();
    } else if (!silent && r && r.error === 'too-large') {
      showToast('⚠ البيانات كبيرة على السحابة — آخر تعديل مش اتحفظ سحابيًا');
    }
    // فشل شبكة → فضّل dirty ونجرب تاني عند أول تعديل جديد أو لما النت يرجع
  } finally { cloudSyncBusy = false; }
}

// ===== مزامنة صور المنتجات =====
function cloudQueueImage(key, dataUrl) {
  if (!cloudAuth || !key) return;
  cloudImgQueue[key] = dataUrl;
  clearTimeout(cloudImgTimer);
  cloudImgTimer = setTimeout(cloudFlushImages, 3000);
}
function cloudQueueImageDelete(key) { cloudQueueImage(key, null); }

async function cloudFlushImages() {
  if (!cloudAuth) return;
  if (cloudImgBusy) { clearTimeout(cloudImgTimer); cloudImgTimer = setTimeout(cloudFlushImages, 3000); return; }
  const keys = Object.keys(cloudImgQueue);
  if (keys.length === 0) return;
  cloudImgBusy = true;
  try {
    for (const key of keys) {
      const dataUrl = cloudImgQueue[key];
      delete cloudImgQueue[key];
      try {
        if (dataUrl === null) {
          const r = await apiData('img-del', { email: cloudAuth.email, token: cloudAuth.token, key });
          if (r && r.ok) delete cloudImgSha[key];
        } else {
          const r = await apiData('img-put', { email: cloudAuth.email, token: cloudAuth.token, key, dataUrl });
          if (r && r.ok) cloudImgSha[key] = 'local';
        }
        saveCloudImgSha();
      } catch (e) {}
    }
  } finally { cloudImgBusy = false; }
}

// تنزيل الصور اللي مش موجودة على الجهاز (أو اللي اتغيرت) من السحابة
async function cloudSyncImagesDown() {
  if (!cloudAuth) return;
  const lst = await apiData('img-list', { email: cloudAuth.email, token: cloudAuth.token });
  if (!lst || !lst.ok || !Array.isArray(lst.images)) return;
  let changed = false;
  for (const f of lst.images) {
    if (cloudImgSha[f.key] === f.sha || cloudImgSha[f.key] === 'local') continue;
    const g = await apiData('img-get', { email: cloudAuth.email, token: cloudAuth.token, key: f.key });
    if (g && g.ok && g.dataUrl) {
      if (f.key === 'store_profile') {
        // صورة المحل
        if (!storeProfile) storeProfile = {};
        storeProfile.image = g.dataUrl;
        saveUserSession();
        updateShopAvatar();
      } else {
        await idbPut(f.key, g.dataUrl);
        const it = ITEMS.find(i => 'item_' + i.id === f.key);
        if (it && !it.hasImage) { it.hasImage = true; }
      }
      cloudImgSha[f.key] = f.sha;
      changed = true;
    }
  }
  if (changed) {
    saveCloudImgSha();
    if (typeof renderInventory === 'function') { try { renderInventory(); renderDashboard(); } catch (e) {} }
  }
}

// رفع كل صور الجهاز للسحابة (لأول مرة الحساب يشتغل على السحابة)
async function cloudUploadAllLocalImages() {
  if (!cloudAuth) return;
  for (const it of ITEMS) {
    if (!it.hasImage) continue;
    try {
      const d = await idbGet('item_' + it.id);
      if (d) cloudQueueImage('item_' + it.id, d);
    } catch (e) {}
  }
  if (storeProfile && storeProfile.image) cloudQueueImage('store_profile', storeProfile.image);
}

// هل بيانات الجهاز فيها حاجة؟ (عشان نعرف نستبدلها أو نرفعها)
function localDataHasContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const d = JSON.parse(raw);
    return (d.items && d.items.length > 0) || (d.suppliers && d.suppliers.length > 0) ||
      (d.purchases && d.purchases.length > 0) || (d.movements && d.movements.length > 0) ||
      (d.revenues && d.revenues.length > 0) || (d.expenses && d.expenses.length > 0) ||
      (d.sales && d.sales.length > 0) || (d.history && d.history.length > 0) ||
      (d.reserveLog && d.reserveLog.length > 0) || (typeof d.cashReserve === 'number' && d.cashReserve !== 0);
  } catch (e) { return false; }
}

// استبدال بيانات الجهاز ببيانات السحابة ثم ريفرش
function applyCloudPayload(cloudJson) {
  try {
    const payload = JSON.parse(cloudJson);
    localStorage.setItem(STORAGE_KEY, cloudJson);
    if (payload.profile && typeof payload.profile === 'object') {
      const cur = storeProfile || {};
      storeProfile = Object.assign({}, cur, payload.profile);
      // صورة المحل بتتزامن لوحدها (مش جوه الملف) — نحافظ على الصورة المحلية لو موجودة
      saveUserSession();
    }
    cloudImgSha = {};
    cloudDirty = false;
    clearTimeout(cloudSyncTimer);
    saveCloudImgSha();
    location.reload();
    return true;
  } catch (e) { return false; }
}

// بعد تسجيل الدخول/التسجيل بنجاح: جلب بيانات الحساب من السحابة أو رفع بيانات الجهاز
async function cloudAfterLogin(email, token) {
  if (!email || !token) return;
  cloudAuth = { email, token };
  saveCloudAuth();
  // إلغاء أي رفع معلق من لحظة الدخول عشان القرار يتاخد بعد ما نشوف السحابة
  cloudDirty = false;
  clearTimeout(cloudSyncTimer);
  try {
    const r = await apiData('pull', { email, token });
    if (r && r.ok && !r.empty && r.data) {
      // في بيانات على السحابة للحساب ده
      if (localDataHasContent()) {
        const useCloud = confirm(
          '☁️ لقينا بيانات محفوظة في السحابة للحساب ده (آخر تحديث: ' + (r.updated ? new Date(r.updated).toLocaleString('ar-EG') : 'سابق') + ')\n\n' +
          'موافق = استبدل بيانات الجهاز ده ببيانات السحابة\n' +
          'إلغاء = خلي بيانات الجهاز زي ما هي وارفعها على السحابة'
        );
        if (useCloud) {
          const ok = applyCloudPayload(r.data);
          if (!ok) showToast('تعذر تطبيق بيانات السحابة');
          return;
        }
        // خلي بيانات الجهاز → ارفعها
        await cloudPushNow(true);
      } else {
        // الجهاز فاضي → طبّق بيانات السحابة على طول
        const ok = applyCloudPayload(r.data);
        if (!ok) showToast('تعذر تطبيق بيانات السحابة');
        return;
      }
    } else {
      // مفيش بيانات سحابية → ارفع بيانات الجهاز (أول مرة)
      if (localDataHasContent()) {
        cloudDirty = true;
        await cloudPushNow(true);
        await cloudUploadAllLocalImages();
        await cloudFlushImages();
        showToast('☁️ بيانات المحل اترفعت للسحابة — هتلاقيها على أي جهاز بنفس الحساب');
      }
    }
    // نزّل أي صور ناقصة (لو فيه بيانات سحابية اتحملت قبل كده)
    await cloudSyncImagesDown();
    updateCloudSyncUI();
  } catch (e) {
    console.error('cloudAfterLogin:', e);
  }
}

// بداية التشغيل بعد الدخول (جلسة محفوظة): هات أحدث نسخة من السحابة + الصور الجديدة
// المقارنة بالتوقيت: آخر جهاز عدّل هو المحفوظ — يعني تعديلات أي جهاز تظهر على الباقي عند الفتح
async function cloudBootAfterStart() {
  if (!cloudAuth || !currentUser) return;
  try {
    if (cloudDirty) {
      // فيه تعديلات محلية مش مرفوعة (مثلاً الجهاز كان offline) → ارفعها الأول
      await cloudPushNow(true);
    } else {
      const r = await apiData('pull', { email: cloudAuth.email, token: cloudAuth.token });
      if (r && r.ok && !r.empty && r.data) {
        const localSavedAt = localStorage.getItem('lulu_saved_at') || '';
        const cloudAt = r.updated || '';
        const cloudNewer = !localSavedAt || !cloudAt || cloudAt > localSavedAt;
        const localRaw = localStorage.getItem(STORAGE_KEY);
        if (cloudNewer && localRaw !== r.data) {
          // تعديلات من جهاز تاني لسه ما وصلتش للجهاز ده → طبّقها
          const ok = applyCloudPayload(r.data);
          if (!ok) showToast('تعذر تحديث البيانات من السحابة');
          return;
        }
      } else if (r && r.ok && r.empty && localDataHasContent()) {
        // الحساب لسه ما ارفعش بيانات من الجهاز ده (أول مزامنة بعد تحديث النسخة)
        cloudDirty = true;
        await cloudPushNow(true);
        await cloudUploadAllLocalImages();
        await cloudFlushImages();
      }
    }
    await cloudSyncImagesDown();
    updateCloudSyncUI();
  } catch (e) { console.error('cloudBootAfterStart:', e); }
}

// مؤشر المزامنة في صفحة حسابي
function updateCloudSyncUI() {
  const el = document.getElementById('cloudSyncStatus');
  if (!el) return;
  if (!cloudAuth) { el.textContent = '☁️ المزامنة السحابية: مش متاحة للحساب ده'; return; }
  if (lastSyncAt) {
    try {
      el.textContent = '☁️ المزامنة السحابية: شغالة — آخر مزامنة ' + lastSyncAt.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) + ' — نفس البيانات على أي جهاز';
    } catch (e) { el.textContent = '☁️ المزامنة السحابية: شغالة — نفس البيانات على أي جهاز'; }
  } else {
    el.textContent = '☁️ المزامنة السحابية: شغالة — نفس البيانات على أي جهاز بنفس الحساب';
  }
}

// لما الجهاز يرجع أونلاين → ارفع أي تعديلات معلقة
window.addEventListener('online', () => { if (cloudDirty) cloudPushNow(true); });
// لما الصفحة تتخفي → ارفع فورًا (أفضل مجهود)
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && cloudDirty) cloudPushNow(true);
});

// ===== الدخول بحساب جوجل (Gmail) =====
const GOOGLE_CLIENT_ID = '293478835401-st2pbm3p3o7cags595b6u6mug9oj7r9j.apps.googleusercontent.com';
let googleRetries = 0;
function initGoogleSignIn() {
  if (window.google && window.google.accounts && window.google.accounts.id) {
    try {
      google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: handleGoogleCredential });
      google.accounts.id.renderButton(document.getElementById('googleBtn'), { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: 'ar', width: 280 });
    } catch (e) { console.error('خطأ تشغيل تسجيل الدخول بجوجل:', e); }
  } else if (googleRetries < 10) {
    googleRetries++;
    setTimeout(initGoogleSignIn, 500);
  }
}

async function handleGoogleCredential(response) {
  try {
    const payload = JSON.parse(atob(response.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    const email = (payload.email || '').toLowerCase();
    if (!email) { showToast('فشل تسجيل الدخول بجوجل'); return; }
    let user = { name: payload.name || email.split('@')[0], email, phone: '', image: payload.picture || '' };

    // سجّل/حدّث الحساب في السحابة عشان يشتغل من أي موبايل
    const r = await apiUsers('login-google', { email, name: user.name, image: user.image, phone: user.phone });
    if (r && r.ok && r.user) user = r.user;

    upsertLocalUser({ name: user.name, email, phone: user.phone || '', image: user.image || '' });
    currentUser = { name: user.name, email, phone: user.phone || '', image: user.image || '', loginTime: new Date().toISOString() };
    saveUserSession();
    updateUserAvatar(); updateShopAvatar();
    showToast('مرحباً ' + user.name);
    initApp();
    // جلب بيانات المحل من السحابة — نفس البيانات على أي جهاز
    if (r && r.token) cloudAfterLogin(email, r.token);
  } catch (e) {
    showToast('فشل تسجيل الدخول بجوجل');
  }
}

function showSetupScreen() {
  storeImage = null;
  document.getElementById('setupImagePreview').src = '';
  document.getElementById('setupImagePreview').style.display = 'none';
  document.getElementById('setupImagePlaceholder').style.display = 'flex';
  document.getElementById('setupStoreName').value = '';
  document.getElementById('setupBusinessType').value = '';
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById('screen-setup').classList.remove('hidden');
}

function handleSetupImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('اختر ملف صورة'); return; }
  compressImageFile(file, (dataUrl) => {
    if (dataUrl.length > 2.8 * 1024 * 1024) { showToast('الصورة كبيرة جداً — جرّب صورة أصغر'); return; }
    storeImage = dataUrl;
    const img = document.getElementById('setupImagePreview');
    img.src = storeImage;
    img.style.display = 'block';
    document.getElementById('setupImagePlaceholder').style.display = 'none';
  });
}

function completeSetup() {
  const name = document.getElementById('setupStoreName').value.trim();
  if (!name) { showToast('أدخل اسم المحل'); return; }
  const businessType = document.getElementById('setupBusinessType').value;
  if (!businessType) { showToast('اختر نوع التجارة'); return; }
  const currency = document.getElementById('setupCurrency').value;
  storeProfile = { name, businessType, image: storeImage, currency, createdAt: new Date().toISOString() };
  saveUserSession();
  showToast('تم إعداد المحل: ' + name);
  // تحديث اسم المحل في كل الإعدادات
  updateStoreNameEverywhere();
  showScreen('dashboard');
}

function updateStoreNameEverywhere() {
  if (!storeProfile) return;
  // تحديث عنوان التطبيق
  document.querySelectorAll('.appbar-title').forEach(el => {
    if (el.textContent === 'إدارة وتوجيه المحل') {
      // لا نغير الشاشات الفرعية
    }
  });
  // تحديث اسم المحل في الإعدادات
  const storeNameInput = document.getElementById('setStoreName');
  if (storeNameInput) storeNameInput.value = storeProfile.name;
}

// ===== عرض وحفظ بيانات المحل في الإعدادات =====
// ===== بيانات العميل =====
function fillProfile() {
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v || '—'; };
  set('cardProfileName', currentUser && currentUser.name);
  set('cardProfileEmail', currentUser && currentUser.email);
  set('cardProfilePhone', currentUser && currentUser.phone);
  const img = document.getElementById('cardProfileAvatar');
  const icon = document.getElementById('cardProfileIcon');
  if (img && icon) {
    if (currentUser && currentUser.image) { img.src = currentUser.image; img.style.display = 'block'; icon.style.display = 'none'; }
    else { img.style.display = 'none'; icon.style.display = 'flex'; }
  }
}

function editProfile() {
  if (!currentUser) return;
  const newName = prompt('اسم المستخدم:', currentUser.name || '');
  if (newName === null) return;
  const newPhone = prompt('رقم الهاتف:', currentUser.phone || '');
  if (newPhone === null) return;
  currentUser.name = newName.trim() || currentUser.name;
  currentUser.phone = newPhone.trim();
  const users = getRegisteredUsers();
  const idx = users.findIndex(u => (u.email || '').toLowerCase() === (currentUser.email || '').toLowerCase());
  if (idx > -1) { users[idx].name = currentUser.name; users[idx].phone = currentUser.phone; saveRegisteredUsers(users); }
  saveUserSession();
  fillProfile();
  showToast('تم تحديث البيانات');
}

function renderSettings() {
  fillProfile();
  if (storeProfile) {
    const nameEl = document.getElementById('setStoreName');
    const curEl = document.getElementById('setCurrency');
    const btEl = document.getElementById('setBusinessType');
    if (nameEl) nameEl.value = storeProfile.name || '';
    if (curEl) curEl.value = storeProfile.currency || 'ج.م';
    if (btEl) btEl.value = storeProfile.businessType || '';
  }
}
function saveStoreSettings() {
  if (!storeProfile) storeProfile = {};
  const nameEl = document.getElementById('setStoreName');
  const curEl = document.getElementById('setCurrency');
  const btEl = document.getElementById('setBusinessType');
  if (nameEl && nameEl.value.trim()) storeProfile.name = nameEl.value.trim();
  if (curEl) storeProfile.currency = curEl.value;
  if (btEl && btEl.value) storeProfile.businessType = btEl.value;
  saveUserSession();
  updateShopAvatar();
  showToast('تم حفظ بيانات المحل');
}

function logout() {
  if (!confirm('هل تريد تسجيل الخروج؟ سيتم حفظ بيانات محلك.')) return;
  closeUserProfile();
  // لو فيه تعديلات مش مرفوعة → ارفعها قبل الخروج
  if (typeof cloudDirty !== 'undefined' && cloudDirty) cloudPushNow(true);
  currentUser = null;
  saveUserSession();
  showToast('تم تسجيل الخروج');
  showAuthScreen();
}

// ===== أيقونة المستخدم + نافذة البيانات =====
function updateUserAvatar() {
  const btn = document.getElementById('userAvatarBtn');
  const icon = document.getElementById('userAvatarIcon');
  if (!btn || !icon) return;
  if (currentUser && currentUser.image) {
    icon.style.display = 'none';
    if (!btn.querySelector('img')) {
      const img = document.createElement('img');
      img.src = currentUser.image;
      img.alt = currentUser.name || '';
      btn.appendChild(img);
    } else {
      btn.querySelector('img').src = currentUser.image;
    }
  } else if (currentUser && currentUser.name) {
    // عرض أول حرف من الاسم
    if (btn.querySelector('img')) btn.querySelector('img').remove();
    icon.style.display = 'block';
    icon.textContent = currentUser.name.charAt(0).toUpperCase();
  } else {
    if (btn.querySelector('img')) btn.querySelector('img').remove();
    icon.style.display = 'block';
    icon.textContent = '👤';
  }
}

function showUserProfile() {
  if (!currentUser) { showAuthScreen(); return; }
  // ملء البيانات
  const avatar = document.getElementById('profileAvatar');
  const nameEl = document.getElementById('profileName');
  const emailEl = document.getElementById('profileEmail');
  const phoneEl = document.getElementById('profilePhone');
  const loginTimeEl = document.getElementById('profileLoginTime');
  const sinceEl = document.getElementById('profileSince');
  const storeNameEl = document.getElementById('profileStoreName');
  const storeTypeEl = document.getElementById('profileStoreType');
  const logoBox = document.getElementById('storeLogoBox');

  // Avatar
  if (avatar) {
    avatar.innerHTML = '';
    if (currentUser.image) {
      const img = document.createElement('img');
      img.src = currentUser.image;
      avatar.appendChild(img);
    } else {
      avatar.textContent = (currentUser.name || '👤').charAt(0).toUpperCase();
    }
  }
  if (nameEl) nameEl.textContent = currentUser.name || 'مستخدم';
  if (emailEl) emailEl.textContent = currentUser.email || '—';
  if (phoneEl) {
    phoneEl.textContent = currentUser.phone || '—';
    phoneEl.href = currentUser.phone ? 'tel:' + currentUser.phone : '#';
  }
  if (loginTimeEl) {
    try {
      const dt = new Date(currentUser.loginTime);
      loginTimeEl.textContent = dt.toLocaleString('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch { loginTimeEl.textContent = currentUser.loginTime || 'لا يوجد'; }
  }
  // عضو منذ: من بيانات الحساب المسجل أو من وقت إنشاء الجلسة
  let since = currentUser.createdAt;
  if (!since) {
    const u = getRegisteredUsers().find(x => (x.email || '').toLowerCase() === (currentUser.email || '').toLowerCase());
    if (u && u.createdAt) since = u.createdAt;
  }
  if (sinceEl) {
    try { sinceEl.textContent = since ? new Date(since).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'; }
    catch { sinceEl.textContent = since || '—'; }
  }
  if (storeNameEl) storeNameEl.textContent = (storeProfile && storeProfile.name) ? storeProfile.name : 'لم يُعد بعد';
  if (storeTypeEl) storeTypeEl.textContent = (storeProfile && storeProfile.businessType) ? (storeProfile.businessType + (storeProfile.currency ? ' — ' + storeProfile.currency : '')) : 'اختر نوع التجارة من الإعدادات';
  if (logoBox) {
    logoBox.innerHTML = '';
    if (storeProfile && storeProfile.image) {
      const img = document.createElement('img');
      img.src = storeProfile.image;
      logoBox.appendChild(img);
    } else {
      logoBox.textContent = '🏪';
    }
  }
  updateCloudSyncUI(); // حالة المزامنة السحابية
  toggleProfileEdit(false);
  document.getElementById('userProfileModal').classList.remove('hidden');
}

// صورة المحل في شريط الشاشة الرئيسية جنب صورة المستخدم
function updateShopAvatar() {
  const btn = document.getElementById('shopAvatarBtn');
  const icon = document.getElementById('shopAvatarIcon');
  if (!btn || !icon) return;
  if (storeProfile && storeProfile.image) {
    icon.style.display = 'none';
    let img = btn.querySelector('img');
    if (!img) { img = document.createElement('img'); btn.appendChild(img); }
    img.src = storeProfile.image;
    img.alt = (storeProfile && storeProfile.name) || 'المحل';
  } else {
    if (btn.querySelector('img')) btn.querySelector('img').remove();
    icon.style.display = 'block';
    icon.textContent = (storeProfile && storeProfile.name) ? storeProfile.name.charAt(0) : '🏪';
  }
}

// تغيير صورة المستخدم من صفحة حسابي
function handleProfileImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('اختر ملف صورة'); return; }
  compressImageFile(file, (dataUrl) => {
    if (dataUrl.length > 2.8 * 1024 * 1024) { showToast('الصورة كبيرة جداً — جرّب صورة أصغر'); return; }
    currentUser.image = dataUrl;
    // مزامنة الصورة مع الحساب المسجل
    const users = getRegisteredUsers();
    const idx = users.findIndex(u => (u.email || '').toLowerCase() === (currentUser.email || '').toLowerCase());
    if (idx > -1) { users[idx].image = dataUrl; saveRegisteredUsers(users); }
    saveUserSession();
    showUserProfile();   // تحديث الأفاتار فوراً
    fillProfile();       // تحديث بطاقة الإعدادات
    showToast('تم تحديث صورة الحساب');
  });
}

// تغيير صورة/شعار المحل من صفحة حسابي
function handleStoreLogoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('اختر ملف صورة'); return; }
  if (!storeProfile) storeProfile = {};
  compressImageFile(file, (dataUrl) => {
    if (dataUrl.length > 2.8 * 1024 * 1024) { showToast('الصورة كبيرة جداً — جرّب صورة أصغر'); return; }
    storeProfile.image = dataUrl;
    saveUserSession();
    cloudQueueImage('store_profile', dataUrl); // صورة المحل تتزامن كمان
    showUserProfile();   // تحديث الشعار فوراً
    fillProfile();
    updateShopAvatar();  // تحديث أيقونة المحل في الشاشة الرئيسية
    showToast('تم تحديث صورة المحل');
  });
}

// إظهار/إخفاء نموذج تعديل الاسم والهاتف داخل البطاقة
function toggleProfileEdit(show) {
  const row = document.getElementById('profileEditRow');
  if (!row) return;
  if (show && currentUser) {
    document.getElementById('editNameInput').value = currentUser.name || '';
    document.getElementById('editPhoneInput').value = currentUser.phone || '';
    row.classList.remove('hidden');
  } else {
    row.classList.add('hidden');
  }
}

// حفظ تعديلات الاسم والهاتف
function saveProfileEdits() {
  if (!currentUser) return;
  const name = document.getElementById('editNameInput').value.trim();
  const phone = document.getElementById('editPhoneInput').value.trim();
  if (!name) { showToast('أدخل الاسم'); return; }
  if (phone && !/^[\d+\-\s]{5,}$/.test(phone)) { showToast('رقم الهاتف غير صحيح'); return; }
  currentUser.name = name;
  currentUser.phone = phone;
  const users = getRegisteredUsers();
  const idx = users.findIndex(u => (u.email || '').toLowerCase() === (currentUser.email || '').toLowerCase());
  if (idx > -1) { users[idx].name = name; users[idx].phone = phone; saveRegisteredUsers(users); }
  saveUserSession();
  toggleProfileEdit(false);
  showUserProfile();
  fillProfile();
  showToast('تم حفظ بياناتك');
}

function closeUserProfile() {
  document.getElementById('userProfileModal').classList.add('hidden');
}

function downloadApp() {
  if (deferredPWAInstall) {
    deferredPWAInstall.prompt();
    deferredPWAInstall.userChoice.then((choice) => {
      if (choice.outcome === 'accepted') {
        showToast('تم التثبيت بنجاح');
        localStorage.setItem('appDownloaded_v2', '1');
        initApp();
      }
      deferredPWAInstall = null;
    });
  } else {
    const hint = document.getElementById('installHint');
    if (hint) hint.style.display = 'block';
    showToast('من قائمة المتصفح اختر "إضافة إلى الشاشة الرئيسية"');
  }
}

// ===== التهيئة =====
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  // نقل حركات الأيام السابقة للسجل تلقائياً + استرجاع صور الأصناف من IndexedDB
  if (archiveOldDays()) saveData();
  // لو رف المحل اتولّد من الحركات القديمة (ترحيل) → احفظه
  if (window.__shopMigrated) { delete window.__shopMigrated; saveData(); }
  restoreItemImages();
  seedMovements();
  loadTheme();
  registerSW();
  renderPinKeypad();
  renderDashboard();
  renderFilters();
  renderInventory();
  renderRestock();
  renderAccounts();
  renderSales();
  initGoogleSignIn();
  // بدء التطبيق من الشاشة المناسبة
  initApp();

  document.getElementById('searchInput').addEventListener('input', (e) => { currentSearch = e.target.value; renderInventory(); });
  document.getElementById('modalAmount').addEventListener('keypress', (e) => { if (e.key === 'Enter') document.getElementById('modalDesc').focus(); });
  document.getElementById('modalDesc').addEventListener('keypress', (e) => { if (e.key === 'Enter') confirmModal(); });
  document.getElementById('itemName').addEventListener('keypress', (e) => { if (e.key === 'Enter') { e.preventDefault(); document.getElementById('itemBalance').focus(); } });
  ['itemBalance','itemMin','itemTarget','itemCost','itemNotes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keypress', (e) => { if (e.key === 'Enter') { e.preventDefault(); saveItemFromModal(); } });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); closeItemModal(); closeSupplierModal(); closePaymentModal(); closeDebtModal(); closePurchaseModal(); closeStocktakeModal(); }
  });
});
