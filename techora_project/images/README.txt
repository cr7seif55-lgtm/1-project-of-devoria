TECHORA - Responsive Landing Page
==================================

1) افتح مجلد المشروع في VS Code.
2) افتح index.html في المتصفح أو استخدم Live Server.
3) ملف التنسيق المنفصل هو style.css.
4) كل الصور موجودة داخل مجلد images.

هيكل المشروع:
techora_project/
  index.html
  style.css
  script.js
  images/
    hero-watch.jpg
    promo-watch.jpg
    promo-audio.jpg
    category-watches.jpg
    category-audio.jpg
    category-phones.jpg
    category-cameras.jpg
    category-accessories.jpg
    product-1.jpg ... product-8.jpg
    season-banner.jpg

ملاحظات:
- استخدمت صورًا مقتبسة (قصاصات) من لقطات الفيديو المرفق؛ لذلك جودتها مرتبطة بدقة الفيديو.
- لم يتم إرفاق style.css أصلي منفصل مع الطلب؛ لذلك استخدمت خط Inter كخط قريب من التصميم. إذا كان لديك ملف الخط الأصلي، غيّر قيمة --font في بداية style.css.
- القائمة في الشاشات الصغيرة تعمل باستخدام checkbox وCSS فقط.
- الأزرار والروابط تصميمية (واجهة Front-End ثابتة) وليست مرتبطة بسلة شراء أو نظام دفع حقيقي.

التفاعلات الجديدة:
- Add to Cart يضيف المنتج إلى السلة ويزيد العداد بجوار أيقونة السلة.
- الضغط على أيقونة السلة يفتح نافذة جانبية فيها المنتجات والكميات والإجمالي.
- يمكن زيادة/تقليل الكمية أو حذف منتج.
- View يفتح تفاصيل المنتج.
- Checkout يفتح WhatsApp برسالة الطلب.
  غيّر رقم 201000000000 في script.js إلى رقم واتساب المتجر.
- نموذج البريد يعرض تأكيدًا محليًا فقط؛ إرسال رسائل بريد حقيقية يحتاج خدمة بريد أو Backend.
