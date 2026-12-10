/* ملف مولّد تلقائيًا من data/products.json — متعدّلوش بإيدك.
   لتحديثه: node build/embed.mjs
   وظيفته الوحيدة إن الصفحات تشتغل لما تفتحها من الديسك بدون سيرفر. */
window.__SHOP_DATA__ = {
  "_notes": {
    "what_this_file_is": "كل بيانات المتجر: الاسم، رقم واتساب، رابط الدفع، البانر، الأقسام، والمنتجات. الصفحات بتقرأ الملف ده وحدها.",
    "how_to_add_a_product": "انسخ آخر منتج، غيّر id (إنجليزي صغير وفريد)، name، category، price، image، description. لو حطيت old_price بيظهر السعر القديم مشطوب ونسبة الخصم بتتحسب لوحدها.",
    "gallery": "gallery قائمة صور المنتج. أول صورة هي الأساسية. دلوقتي فيها نسخ مكبّرة من نفس الرسم.",
    "badge": "badge نص صغير فوق الصورة (الأكثر مبيعاً / جديد). سيبه فاضي لو مش عايزه.",
    "placeholders": "كل الأسعار والتقييمات والصور أمثلة للعرض. preview_banner: true بيظهر شريط تنبيه فوق الصفحة.",
    "whatsapp": "رقم واتساب المتجر: 201065669822 (بالكود الدولي بدون + وبدون مسافات). بيتغيّر من هنا بس.",
    "payment": "حط رابط Paymob في shop.payment.paymob_link، أو payment_link جوه منتج معين. طالما فاضي زرار (ادفع) مقفول.",
    "policies": "نصوص التوصيل والاستبدال (announcement و trust) أمثلة — لازم تتغيّر لسياسة المتجر الحقيقية."
  },
  "shop": {
    "name": "KM Store",
    "tagline": "إلكترونيات وأكسسوارات مختارة",
    "currency_label": "ج.م",
    "whatsapp_number": "201065669822",
    "whatsapp_number_placeholder": false,
    "payment": {
      "paymob_link": ""
    },
    "preview_banner": false,
    "preview_banner_text": "نسخة معاينة — المنتجات والأسعار والصور أمثلة للعرض",
    "announcement": "توصيل لكل المحافظات · الدفع عند الاستلام · استبدال خلال ١٤ يوم",
    "hero": {
      "eyebrow": "عروض الأسبوع",
      "title": "أشياء بتفرق في يومك",
      "text": "صوتيات وإكسسوارات مختارة بعناية، توصيل لكل المحافظات والدفع عند الاستلام.",
      "cta": "اتفرج على العروض",
      "image": "assets/img/products/hero.jpg",
      "badge": "خصم لحد ٣٠٪"
    },
    "trust": [
      {
        "icon": "truck",
        "title": "توصيل سريع",
        "text": "٢–٤ أيام لكل المحافظات"
      },
      {
        "icon": "cash",
        "title": "دفع عند الاستلام",
        "text": "تدفع لما الأوردر يوصلك"
      },
      {
        "icon": "return",
        "title": "استبدال ١٤ يوم",
        "text": "لو المنتج مش مناسب"
      }
    ]
  },
  "categories": [
    {
      "id": "audio",
      "name": "صوتيات",
      "image": "assets/img/products/cat-audio.jpg"
    },
    {
      "id": "power",
      "name": "شواحن وإضاءة",
      "image": "assets/img/products/cat-power.jpg"
    },
    {
      "id": "watches",
      "name": "ساعات",
      "image": "assets/img/products/cat-watches.jpg"
    },
    {
      "id": "accessories",
      "name": "إكسسوارات",
      "image": "assets/img/products/cat-accessories.jpg"
    }
  ],
  "products": [
    {
      "id": "earbuds",
      "name": "سماعات لاسلكية صغيرة",
      "category": "audio",
      "price": 1850,
      "old_price": 2650,
      "rating": 4.6,
      "reviews": 214,
      "badge": "الأكثر مبيعاً",
      "bestseller": true,
      "image": "assets/img/products/earbuds.jpg",
      "gallery": [
        "assets/img/products/earbuds.jpg",
        "assets/img/products/earbuds-2.jpg",
        "assets/img/products/earbuds-3.jpg"
      ],
      "tagline": "صوت متوازن في حجم يدخل الجيب",
      "description": "سماعات لاسلكية بعلبة شحن صغيرة تدخل جيب البنطلون. الصوت متوازن، والميكروفون واضح في المكالمات، ولمسة واحدة توقف وتشغّل.",
      "specs": [
        {
          "label": "الشحن",
          "value": "حتى ٦ ساعات + ١٨ ساعة من العلبة"
        },
        {
          "label": "الاتصال",
          "value": "بلوتوث ٥.٣"
        },
        {
          "label": "الوزن",
          "value": "٤٢ جرام مع العلبة"
        }
      ]
    },
    {
      "id": "watch",
      "name": "ساعة يد بسيطة",
      "category": "watches",
      "price": 2400,
      "old_price": 3200,
      "rating": 4.4,
      "reviews": 96,
      "badge": "",
      "image": "assets/img/products/watch.jpg",
      "gallery": [
        "assets/img/products/watch.jpg",
        "assets/img/products/watch-2.jpg",
        "assets/img/products/watch-3.jpg"
      ],
      "tagline": "واجهة نظيفة وسوار جلد",
      "description": "ساعة بوجه بسيط بدون أرقام مزدحمة، وسوار جلد طبيعي يلين مع الوقت. مناسبة لكل يوم، وتلبس مع أي حاجة.",
      "specs": [
        {
          "label": "الحركة",
          "value": "كوارتز"
        },
        {
          "label": "السوار",
          "value": "جلد طبيعي ٢٠ مم"
        },
        {
          "label": "مقاومة الماء",
          "value": "٣ ATM"
        }
      ]
    },
    {
      "id": "lamp",
      "name": "مصباح مكتب قابل للشحن",
      "category": "power",
      "price": 950,
      "old_price": 1290,
      "rating": 4.7,
      "reviews": 188,
      "badge": "الأكثر مبيعاً",
      "bestseller": true,
      "image": "assets/img/products/lamp.jpg",
      "gallery": [
        "assets/img/products/lamp.jpg",
        "assets/img/products/lamp-2.jpg",
        "assets/img/products/lamp-3.jpg"
      ],
      "tagline": "ضوء دافئ يشتغل بدون سلك",
      "description": "مصباح صغير ببطارية داخلية وثلاث درجات إضاءة. يتنقل بين المكتب وجانب السرير، ويتشحن بكابل USB-C.",
      "specs": [
        {
          "label": "الإضاءة",
          "value": "٣ درجات، دافئ وبارد"
        },
        {
          "label": "البطارية",
          "value": "حتى ١٢ ساعة"
        },
        {
          "label": "الشحن",
          "value": "USB-C"
        }
      ]
    },
    {
      "id": "wallet",
      "name": "حافظة بطاقات جلدية",
      "category": "accessories",
      "price": 420,
      "old_price": 590,
      "rating": 4.3,
      "reviews": 61,
      "badge": "",
      "image": "assets/img/products/wallet.jpg",
      "gallery": [
        "assets/img/products/wallet.jpg",
        "assets/img/products/wallet-2.jpg",
        "assets/img/products/wallet-3.jpg"
      ],
      "tagline": "أربع بطاقات وحجم صغير",
      "description": "حافظة من الجلد المدبوغ تشيل أربع بطاقات وورقة أو اتنين، وتدخل الجيب بسهولة.",
      "specs": [
        {
          "label": "الجلد",
          "value": "طبيعي مدبوغ نباتيًا"
        },
        {
          "label": "السعة",
          "value": "٤ بطاقات + نقد"
        },
        {
          "label": "المقاس",
          "value": "١٠ × ٧ سم"
        }
      ]
    },
    {
      "id": "speaker",
      "name": "مكبر صوت محمول",
      "category": "audio",
      "price": 1600,
      "old_price": 1950,
      "rating": 4.5,
      "reviews": 142,
      "badge": "الأكثر مبيعاً",
      "bestseller": true,
      "image": "assets/img/products/speaker.jpg",
      "gallery": [
        "assets/img/products/speaker.jpg",
        "assets/img/products/speaker-2.jpg",
        "assets/img/products/speaker-3.jpg"
      ],
      "tagline": "صوت أكبر من حجمه",
      "description": "مكبر صوت صغير بصوت واضح وباس معقول، مقاوم لرشاش الماء، ويشتغل حوالي عشر ساعات في الشحنة.",
      "specs": [
        {
          "label": "البطارية",
          "value": "حتى ١٠ ساعات"
        },
        {
          "label": "المقاومة",
          "value": "IPX5"
        },
        {
          "label": "الاتصال",
          "value": "بلوتوث ٥.٠ + AUX"
        }
      ]
    },
    {
      "id": "stand",
      "name": "حامل هاتف من الخشب",
      "category": "accessories",
      "price": 380,
      "old_price": 0,
      "rating": 4.2,
      "reviews": 39,
      "badge": "جديد",
      "image": "assets/img/products/stand.jpg",
      "gallery": [
        "assets/img/products/stand.jpg",
        "assets/img/products/stand-2.jpg",
        "assets/img/products/stand-3.jpg"
      ],
      "tagline": "خشب طبيعي بزاوية مريحة",
      "description": "حامل من الخشب الصلب بزاوية مناسبة لمكالمات الفيديو، ويشيل الموبايل أفقي ورأسي.",
      "specs": [
        {
          "label": "الخشب",
          "value": "زان طبيعي"
        },
        {
          "label": "يناسب",
          "value": "موبايلات حتى ٧ بوصة"
        }
      ]
    },
    {
      "id": "charger",
      "name": "شاحن لاسلكي دائري",
      "category": "power",
      "price": 690,
      "old_price": 890,
      "rating": 4.6,
      "reviews": 173,
      "badge": "",
      "image": "assets/img/products/charger.jpg",
      "gallery": [
        "assets/img/products/charger.jpg",
        "assets/img/products/charger-2.jpg",
        "assets/img/products/charger-3.jpg"
      ],
      "tagline": "حط الموبايل وخلاص",
      "description": "شاحن لاسلكي بقوة ١٥ واط وقاعدة غير قابلة للانزلاق، يشتغل مع أي موبايل يدعم الشحن اللاسلكي.",
      "specs": [
        {
          "label": "القدرة",
          "value": "١٥ واط"
        },
        {
          "label": "الكابل",
          "value": "USB-C، ١ متر"
        }
      ]
    },
    {
      "id": "bag",
      "name": "حقيبة ظهر خفيفة",
      "category": "accessories",
      "price": 1350,
      "old_price": 1750,
      "rating": 4.8,
      "reviews": 57,
      "badge": "الأكثر مبيعاً",
      "bestseller": true,
      "image": "assets/img/products/bag.jpg",
      "gallery": [
        "assets/img/products/bag.jpg",
        "assets/img/products/bag-2.jpg",
        "assets/img/products/bag-3.jpg"
      ],
      "tagline": "لليوم الواحد والسفر القصير",
      "description": "حقيبة ظهر من قماش مقاوم للماء بجيبة لابتوب ١٤ بوصة وجيبة صغيرة قدام. خفيفة ومريحة على الكتف.",
      "specs": [
        {
          "label": "السعة",
          "value": "١٨ لتر"
        },
        {
          "label": "اللابتوب",
          "value": "حتى ١٤ بوصة"
        },
        {
          "label": "القماش",
          "value": "بوليستر مقاوم للماء"
        }
      ]
    }
  ]
};
