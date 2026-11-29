# Order Bot 🛒

بوت طلبات بشكل شات: العميل يختار الأصناف، والطلب يتبعت على واتساب **ويتسجل في Google Sheet**.

## الإعداد

1. افتح `index.html` وعدّل: `SHOP_NAME` و `WHATSAPP_NUMBER` و `PRODUCTS` و `PAYMENTS`.

## ربط Google Sheet

1. اعمل Google Sheet جديد.
2. من القايمة: **Extensions → Apps Script**.
3. امسح الكود الموجود والزق محتوى [`apps-script/Code.gs`](apps-script/Code.gs)، واحفظ.
4. **Deploy → New deployment** → النوع **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. **Deploy** → وافق على الصلاحيات → انسخ **Web app URL** (بيخلص بـ `/exec`).
6. حط الرابط في `index.html`:
   ```js
   const SHEET_URL = "https://script.google.com/macros/s/XXXX/exec";
   ```
7. ارفع التعديل على GitHub.

كل ما عميل يدوس "ابعت الطلب على واتساب"، هيتضاف صف في الشيت بالتاريخ والاسم والموبايل والعنوان والأصناف والإجمالي والدفع والملاحظات.

> لو عدّلت الكود في Apps Script بعد كده: **Deploy → Manage deployments → Edit → Version: New version** عشان الرابط نفسه يفضل شغال.
