#!/bin/bash
# ===================================================================
# سكريبت رفع المشروع على GitHub
# اللؤلؤة الإسلامية - إدارة محل المنظفات
# ===================================================================
#
# المتطلبات:
#   1. git مثبت على جهازك
#   2. حساب GitHub
#   3. إنشاء repo فارغ على GitHub أولاً (بدون README ولا .gitignore)
#      من: https://github.com/new
#
# الاستخدام:
#   1. عدّل المتغيرات بالأسفل (USERNAME و REPO_NAME)
#   2. شغّل: bash push-to-github.sh
#
set -e

# ===== عدّل هذه المتغيرات =====
USERNAME="your-github-username"
REPO_NAME="lulu-islamic-app"
# ==============================

echo "🚀 رفع مشروع اللؤلؤة الإسلامية على GitHub"
echo "   المستخدم: $USERNAME"
echo "   الـ repo: $REPO_NAME"
echo ""

# التحقق من git
if ! command -v git &> /dev/null; then
  echo "❌ git غير مثبت. ثبّته من: https://git-scm.com"
  exit 1
fi

# تهيئة git إن لم يوجد
if [ ! -d .git ]; then
  echo "📦 تهيئة git..."
  git init
  git branch -M main
fi

# إضافة كل الملفات
echo "📝 إضافة الملفات..."
git add .
git status --short

# commit
echo "💾 عمل commit..."
git commit -m "تطبيق اللؤلؤة الإسلامية - إدارة محل المنظفات (PWA + Flutter)

- نسخة ويب PWA كاملة (HTML/CSS/JS)
- شاشات: مخزن، مبيعات، حسابات، موردين، مشتريات، تقارير
- صور للمنتجات + تصنيفات + ترتيب
- الوضع الليلي + قفل PIN
- نسخ احتياطي JSON + تصدير CSV
- مشروع Flutter الأصلي في mokhazny-source.zip
- تعليمات بناء APK" || true

# إضافة remote
echo "🔗 ربط بـ GitHub..."
if git remote get-url origin &> /dev/null; then
  git remote set-url origin "https://github.com/$USERNAME/$REPO_NAME.git"
else
  git remote add origin "https://github.com/$USERNAME/$REPO_NAME.git"
fi

# الرفع
echo "⬆️ رفع الملفات..."
git push -u origin main

echo ""
echo "✅ تم الرفع بنجاح!"
echo "   رابط الـ repo: https://github.com/$USERNAME/$REPO_NAME"
echo ""
echo "🔗 لتفعيل GitHub Pages:"
echo "   1. ادخل Settings → Pages"
echo "   2. Source: Deploy from a branch"
echo "   3. Branch: main → / (root)"
echo "   4. Save — ستحصل على رابط: https://$USERNAME.github.io/$REPO_NAME/"
echo ""
echo "🚀 للنشر على Vercel:"
echo "   ادخل https://vercel.com → New Project → Import هذا الـ repo"
