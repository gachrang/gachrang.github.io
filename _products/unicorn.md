---
# =====================================================================
#  محصول نمونه – «ست اسب تک‌شاخ»
#  ⚠️ همه‌ی اطلاعات و تصاویر این فایل نمونه (placeholder) هستند؛ با اطلاعات واقعی جایگزین کنید.
#  آدرس صفحه از «نام فایل» ساخته می‌شود:  _products/unicorn.md  →  /products/unicorn/
#  راهنمای کامل فیلدها در README.md
# =====================================================================

layout: product                    # ثابت؛ تغییر ندهید
title: "ست اسب تک‌شاخ (نمونه)"       # نام محصول
description: "نمونه: یک تجربه‌ی جذاب برای رنگ‌آمیزی مجسمه‌های گچی."   # توضیح کوتاه (یک جمله)
category: "مجسمه‌های فانتزی"          # اختیاری؛ دسته‌بندی (فیلتر صفحه‌ی محصولات خودکار می‌شود)
accent: "purple"                   # اختیاری؛ رنگ برچسب: green yellow red purple orange blue pink
order: 1                           # ترتیب نمایش (عدد کمتر = بالاتر)
featured: true                     # محصول ویژه
published: true                    # false = مخفی (صفحه و کارت ساخته نمی‌شود)

# تصویر اصلی (مربعی ۱:۱). اولین مورد گالری و کارت محصول است.
cover_image: "/assets/images/products/unicorn/cover.svg"

# گالری ترکیبی. هر مورد یک آیتم است؛ برای حذف، آیتم را پاک کنید.
#   type: image    → src, alt
#   type: video    → src (فایل mp4 داخل assets/videos/), poster (اختیاری), alt
#   type: youtube  → id (شناسه‌ی ویدئو), poster (اختیاری), alt
gallery:
  - type: image
    src: "/assets/images/products/unicorn/front.svg"
    alt: "نمای جلوی مجسمه"
  - type: image
    src: "/assets/images/products/unicorn/side.svg"
    alt: "نمای جانبی مجسمه"
  - type: image
    src: "/assets/images/products/unicorn/back.svg"
    alt: "نمای پشت مجسمه"
  - type: image
    src: "/assets/images/products/unicorn/detail.svg"
    alt: "نمای نزدیک از جزئیات"
  # نمونه‌ی ویدئو (برای فعال‌کردن، علامت # را بردارید و فایل/شناسه‌ی واقعی بگذارید):
  # - type: video
  #   src: "/assets/videos/unicorn-demo.mp4"
  #   poster: "/assets/images/products/unicorn/video-cover.svg"
  #   alt: "ویدئوی معرفی محصول"
  # - type: youtube
  #   id: "YOUTUBE_VIDEO_ID"
  #   alt: "ویدئوی معرفی محصول"

# جدول مشخصات – هر ردیف: label و value (ردیف با مقدار خالی نمایش داده نمی‌شود)
specifications:
  - label: "نوع محصول"
    value: "مجسمه گچی"
  - label: "محتویات بسته"
    value: "نمونه – با اطلاعات واقعی جایگزین شود"
  - label: "گروه سنی"
    value: "نمونه – با اطلاعات واقعی جایگزین شود"

# قیمت (اختیاری): خالی = نمایش داده نمی‌شود
price: ""
currency: "تومان"

# لینک خرید خارجی (اختیاری): خالی = دکمه نمایش داده نمی‌شود
purchase_url: ""
purchase_label: "خرید پکیج"

# دکمه‌ی تماس (اختیاری)
contact_enabled: true
contact_url: ""                    # خالی = لینک تماس سایت (site.yml) یا صفحه‌ی /contact/
contact_label: "سفارش و اطلاعات بیشتر"

# محصولات مرتبط: نام فایل محصول‌ها (بدون .md)
related_products:
  - dinosaur
  - animals
---

متن توضیحات تکمیلی محصول را اینجا با Markdown بنویسید (اختیاری). اگر نمی‌خواهید، این بخش را خالی بگذارید.
