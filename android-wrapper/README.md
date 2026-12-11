# غلاف أندرويد لتطبيق اللؤلؤة الإسلامية (mokhazny.apk)

ملف APK خفيف (~1-2MB) هو غلاف WebView بيفتح أحدث نسخة من التطبيق مباشرة من:
`https://optigroup.duckdns.org/store-app/app.html`

- نفس applicationId والتوقيع بتاع نسخة Flutter القديمة → يتثبت فوقها كتحديث عادي.
- أي تحديث على الويب يوصل مستخدمي الـ APK فوراً من غير تنزيل جديد.
- عند فتح الملفات (CSV/JSON) التطبيق بينادي `LuluAndroid.save(name, base64)` فيتم حفظها في Downloads.
- علامة التمييز في الـ UserAgent: `LuluStoreApp` (تطبيق الويب بيتخطى صفحة التنزيل لو شافها).

## إعادة البناء (لما نغيّر حاجة في الغلاف نفسه — نادر)

```bash
# المتطلبات: JDK 17+ و Android SDK (platforms;android-34 + build-tools;34.0.0) و Gradle 8.7+
export JAVA_HOME=/path/to/jdk
export ANDROID_HOME=/path/to/android-sdk
cd android-wrapper
gradle assembleRelease --no-daemon
# المخرج: app/build/outputs/apk/release/app-release.apk → انسخه كـ mokhazny.apk
```

الـ keystore المشترك: `ci/mokhazny-release.keystore` (alias: mokhazny).
مهم: متغيّرش الـ keystore أبداً — أي APK جديد لازم يتوقّع بنفس المفتاح عشان يثبت فوق القديم.
