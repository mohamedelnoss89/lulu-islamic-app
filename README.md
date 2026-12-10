# اللؤلؤة الإسلامية - إدارة محل المنظفات

<div dir="rtl">

تطبيق ويب تفاعلي (PWA) لإدارة محل منظفات واحد — مخزون، مبيعات، حسابات، موردين، مشتريات، تقارير. يعمل **بدون إنترنت** بالكامل ويمكن تثبيته كتطبيق على الهاتف.

> **التطبيق الأصلي Flutter لأندرويد** متوفر ككود مصدري كامل في ملف `mokhazny-source.zip` — لمن يريد بناء APK حقيقي.

---

## ✨ المميزات

| المجال | الوظائف |
|---|---|
| 🏠 **الرئيسية** | بطاقات إحصائية، تنبيهات الأصناف، حركة شغالة/راكدة، ملخص يومي/أسبوعي/شهري |
| 📦 **المخزن** | بحث، فلاتر (متوفر/قرب يخلص/خلصان/متوقف)، تصنيفات، ترتيب، صور منتجات، أزرار +1/-1/كمية/تعديل/تسوية جرد |
| 🛒 **المبيعات** | تسجيل بيع كامل (صنف+كمية+سعر)، حساب الربح تلقائياً، نقدي/آجل، تحديث المخزون والإيرادات تلقائياً |
| 💼 **الحسابات** | إيرادات/مصروفات متعددة، تصنيفات، صافي الدرج، سجل |
| 📥 **المشتريات** | فاتورة شراء كاملة (مورد+أصناف+كميات+أسعار)، تحديث المخزون وحساب المورد تلقائياً |
| 👥 **الموردون** | بيانات، فواتير، دفعات، كشف حساب، إجمالي الديون |
| 📊 **التقارير** | رسوم بيانية، أكثر 10 أصناف حركة، راكدة، تصدير CSV/PDF |
| 📜 **سجل الحركة** | كل حركة موثقة + إلغاء بحركة عكسية |
| ⚖️ **تسوية جرد** | تصحيح الرصيد مع تسجيل في السجل |
| 💾 **النسخ الاحتياطي** | JSON (نسخ+استعادة)، CSV لكل الجداول |
| 🔒 **الحماية** | PIN، قفل تلقائي |
| 🌙 **الوضع الليلي** | Dark Mode كامل |
| 📱 **PWA** | قابل للتثبيت كتطبيق، يعمل offline |

---

## 🚀 التشغيل المحلي

الملفات static (HTML/CSS/JS) — لا تحتاج build.

### الطريقة 1: فتح مباشر
افتح `index.html` في المتصفح.

### الطريقة 2: خادم محلي (موصى به لـ PWA)
```bash
# Python
python3 -m http.server 3000

# أو Node
npx serve .

# ثم افتح: http://localhost:3000
```

---

## 🌐 النشر

### على Vercel (أسهل)
1. ارفع هذا المجلد إلى GitHub repo
2. ادخل https://vercel.com → New Project → Import
3. Vercel سيكتشف `vercel.json` وينشر تلقائياً

### على Netlify
1. ارفع المجلد إلى GitHub
2. Netlify → New site from Git → اختار الـ repo
3. Build command: (فارغ) | Publish directory: `.`

### على GitHub Pages
```bash
git init
git add .
git commit -m "النسخة الأولى"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
# ثم: Settings → Pages → Source: main branch → / (root)
```

---

## 📱 بناء APK (تطبيق أندرويد الأصلي)

التطبيق الأصلي Flutter كامل في `mokhazny-source.zip`. للبناء:

```bash
unzip mokhazny-source.zip
cd mokhazny
flutter pub get
flutter build apk --release
# المخرج: build/app/outputs/flutter-apk/app-release.apk
```

راجع `APK_BUILD_INSTRUCTIONS.txt` للتفاصيل الكاملة.

---

## 🛠️ التقنيات (نسخة الويب)

- HTML5 + CSS3 + JavaScript (Vanilla)
- PWA (manifest + service worker)
- خط Cairo (Google Fonts)
- لا توجد dependencies خارجية — كل شيء offline

## 🛠️ التقنيات (نسخة Flutter الأصلية)

- Flutter + Dart
- SQLite (sqflite)
- Riverpod (إدارة الحالة)
- Material Design 3
- Clean Architecture

---

## 📁 هيكل الملفات

```
.
├── index.html              # الصفحة الرئيسية
├── styles.css              # كل الأنماط
├── app.js                  # كل المنطق
├── manifest.json           # PWA manifest
├── service-worker.js       # offline caching
├── vercel.json             # إعدادات Vercel
├── mokhazny-source.zip     # مشروع Flutter الكامل
├── APK_BUILD_INSTRUCTIONS.txt
└── README.md
```

---

## 📜 الترخيص

هذا المشروع مخصص لاستخدام صاحب المحل. يمكنك تعديله وتطويره بحرية.

---

## 👥 المساهمة

هذا مشروع مفتوح للتطوير. الأفكار المستقبلية:
- تسجيل العملاء والديون
- باركود/QR للأصناف
- عدة فروع
- صلاحيات مستخدمين
- مزامنة بين الأجهزة

---

**اسم التطبيق:** اللؤلؤة الإسلامية
**الإصدار:** 1.0.0
**اللغة:** عربي (RTL)

</div>
