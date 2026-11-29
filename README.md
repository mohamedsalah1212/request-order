# Order Bot 🛒

بوت طلبات بشكل شات: العميل يختار الأصناف، والطلب يتبعت على واتساب **ويتسجل في Google Sheet**.

## الإعداد

1. افتح `index.html` وعدّل: `SHOP_NAME` و `WHATSAPP_NUMBER` و `PRODUCTS` و `PAYMENTS`.

## ربط Google Sheet

1. افتح https://script.google.com/create (مشروع Apps Script جديد).
2. امسح الكود الموجود والزق محتوى [`apps-script/Code.gs`](apps-script/Code.gs)، واحفظ (Ctrl+S).
3. من القايمة اللي فوق اختار الدالة **setup** ودوس **Run** ← وافق على الصلاحيات
   (لو ظهر "Google hasn't verified this app": Advanced ← Go to … ← Allow).
   هيتعمل شيت اسمه **طلبات المتجر** في Google Drive بتاعك، ورابطه يظهر في الـ Execution log.
4. **Deploy → New deployment** → النوع **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. **Deploy** → انسخ **Web app URL** (بيخلص بـ `/exec`).
6. حط الرابط في `index.html`:
   ```js
   const SHEET_URL = "https://script.google.com/macros/s/XXXX/exec";
   ```
7. ارفع التعديل على GitHub.

كل ما عميل يدوس "ابعت الطلب على واتساب"، هيتضاف صف في الشيت بالتاريخ والاسم والموبايل والعنوان والأصناف والإجمالي والدفع والملاحظات.

> لو عدّلت الكود في Apps Script بعد كده: **Deploy → Manage deployments → Edit → Version: New version** عشان الرابط نفسه يفضل شغال.
