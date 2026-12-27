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
    "policies": "نصوص التوصيل والاستبدال (announcement و trust) أمثلة — لازم تتغيّر لسياسة المتجر الحقيقية.",
    "safka_sync": "قسم products بيتجدد من كتالوج صفقة (scripts/safka-sync.mjs) للمنتجات اللي في data/safka.picks.json. أي منتج فيه manual: true مش بيتلمس.",
    "last_sync": "2026-12-12T12:56:56.318Z",
    "hidden": "حطيت hidden: true على أي منتج مش عايزه يظهر في المتجر. المنتج بيفضل في الملف بكل بياناته (اسم، سعر، صورة) وعشان يرجع تاني امسح السطر ده أو خليه false. الصفحات بتستبعد أي منتج hidden قبل ما ترسم."
  },
  "shop": {
    "name": "KM Store",
    "tagline": "إلكترونيات وإكسسوارات",
    "currency_label": "ج.م",
    "whatsapp_number": "201065669822",
    "whatsapp_number_placeholder": false,
    "payment": {
      "paymob_link": ""
    },
    "preview_banner": false,
    "preview_banner_text": "نسخة معاينة — المنتجات والأسعار والصور أمثلة للعرض",
    "hero": {
      "title": "أشياء بتفرق في يومك",
      "text": "صوتيات وإكسسوارات.",
      "cta": "اتفرج على المنتجات",
      "image": "assets/img/products/hero.jpg"
    },
    "placeholder_notes": {}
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
    },
    {
      "id": "gaming",
      "name": "ألعاب",
      "image": "assets/img/products/cat-gaming.jpg"
    },
    {
      "id": "phones",
      "name": "موبايلات",
      "image": "assets/img/products/cat-phones.jpg"
    }
  ],
  "products": [
    {
      "id": "sk-6af44991eba2187ec461f927",
      "sku": "KCE3i8b",
      "source": "safka",
      "name": "دواية لمبة لاسلكية بالريموت",
      "category": "power",
      "price": 400,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1794394531613-81866905-D7E6-4CCB-BCBF-045CA384F472.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1794394531613-81866905-D7E6-4CCB-BCBF-045CA384F472.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1794394531614-57D4CBE5-AA5B-4D83-8376-AFCACFCDD398.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1794394531614-IMG_4681.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1794394531614-IMG_4683.webp"
      ],
      "tagline": "دواية لمبة لاسلكية بالريموت 💡 تحكم في نور بيتك وإنت مكانك بضغطة زر واحدة!",
      "description": "دواية لمبة لاسلكية بالريموت 💡 تحكم في نور بيتك وإنت مكانك بضغطة زر واحدة! مش محتاج تقوم من مكانك كل شوية علشان تفتح أو تقفل النور! مع دواية اللمبة اللاسلكية بالريموت هتقدر تتحكم في الإضاءة بكل سهولة، وكمان تحدد وقت معين علشان النور يفصل تلقائي من غير أي تدخل منك. حل عملي ومريح لغرف النوم، وغرف الأطفال، والممرات، وأي مكان محتاج تتحكم في إضاءته عن بُعد. أهم المميزات ✅ تحكم لاسلكي بالريموت: شغّل واقفل اللمبة بضغطة زر وإنت قاعد مكانك. ✅ مؤقت إطفاء تلقائي: اختار المدة المناسبة ليك، واللمبة هتفصل تلقائي بعد انتهاء الوقت المحدد. ✅ مواعيد متعددة للمؤقت: خيارات 5 و15 و30 و60 و120 دقيقة لمرونة أكبر في الاستخدام. ✅ تركيب سهل وسريع: بتركب مباشرة في دواية اللمبة العادية E27 من غير الحاجة لتعديلات في الت",
      "specs": [
        {
          "label": "الخيار",
          "value": "مستوردة"
        }
      ]
    },
    {
      "id": "sk-6a257713f6c8815f8dfab84c",
      "sku": "E9kivpj",
      "source": "safka",
      "name": "كابل الشحن الذكي 2x1 المغناطيسي",
      "category": "power",
      "price": 350,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1780840237211-1000368185.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1780840237211-1000368185.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1780840237214-1000368187.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1780840237215-1000368189.webp"
      ],
      "tagline": "⚡ كابل الشحن الذكي المغناطيسي 240W مع حامل مدمج للهاتف 📦 وصف المنتج استمتع بت…",
      "description": "⚡ كابل الشحن الذكي المغناطيسي 240W مع حامل مدمج للهاتف 📦 وصف المنتج استمتع بتجربة شحن مختلفة تمامًا مع كابل الشحن السريع Type-C إلى Type-C بقدرة 240 واط، المصمم ليمنحك سرعة فائقة في الشحن ونقل البيانات، مع ميزة ذكية ومبتكرة وهي الحامل المدمج للهاتف 📱✨. سواء كنت تشاهد الفيديوهات، أو تعمل، أو تجري مكالمات فيديو أثناء الشحن، يتيح لك الحامل المدمج تثبيت الهاتف أفقيًا أو رأسيًا بكل راحة، ليجمع بين الأداء العملي والتصميم العصري في منتج واحد. --- 🔥 أهم المميزات ⚡ شحن فائق السرعة حتى 240W يدعم تقنيات الشحن السريع الحديثة للأجهزة المتوافقة، لتقليل وقت الانتظار لأقصى درجة. 📱 حامل هاتف مدمج يمكن تحويل الجزء المغناطيسي إلى حامل عملي للهاتف أثناء الشحن. 🔄 وضع أفقي ورأسي شاهد الأفلام أو تصفح التطبيقا",
      "specs": [
        {
          "label": "الخيار",
          "value": "مستورد 240w"
        }
      ]
    },
    {
      "id": "sk-68ad0cd3c3315c9e3d9c1fad",
      "sku": "WUszLBZ",
      "source": "safka",
      "name": "حامل موبايل سبيكر 3x1",
      "category": "accessories",
      "price": 550,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1771665943138-IMG_6781.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1771665943138-IMG_6781.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1756171511995-Hc8b03d3c3f364a5aae9e229eb2f669834.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1756171511997-Hd74aa9f23fe24bb9a60eb2e528e139e1V.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1756171511997-Hde5056dcaa2c459bba516c5507b61ce9o.webp"
      ],
      "tagline": "📱🔊 ستاند موبايل 3 في 1 خلي حياتك أسهل مع ستاند الموبايل العبقري اللي بيجمعلك…",
      "description": "📱🔊 ستاند موبايل 3 في 1 خلي حياتك أسهل مع ستاند الموبايل العبقري اللي بيجمعلك ٣ وظائف في جهاز واحد: ستاند للموبايل 1000 أمبير بيتركب ويتفك بسهولة وكمان بيتطبق عشان تاخده معاك في أي مكان. سماعة بلوتوث بصوت نقي وواضح يخليك تستمتع بالمزيكا والفيديوهات. باور بانك يشحن موبايلك في أي وقت وأي مكان وانت مطمن. ✨ الميزة الحلوة فيه إنه أنيق وصغير، تقدر تحطه على المكتب أو في شنطتك من غير ما ياخد مساحة. 💡 مناسب للبيت، الشغل أو حتى السفر، وكمان هيديك تجربة استخدام عملية ومريحة جدًا.",
      "specs": [
        {
          "label": "الخيار",
          "value": "كارت ميموري + بلتوث"
        }
      ]
    },
    {
      "id": "sk-6b01841eb891214eda7a7bed",
      "sku": "eZ3Ct8Y",
      "source": "safka",
      "name": "مشترك كهرباء الحائط الذكي 7×1",
      "category": "power",
      "price": 350,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1795261499329-838C29EE-22EE-48FF-93B9-9DBA0F9C507A.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1795261499329-838C29EE-22EE-48FF-93B9-9DBA0F9C507A.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1795261499330-2C031495-1E48-4666-BBF5-854BC29DCB87.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1795261499330-F4F966D9-2B41-45B0-A414-C431F22AB7F3.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1795261499330-ECAB99A0-BBAA-46BD-997B-6F6B1E627D31.webp"
      ],
      "tagline": "مشترك كهرباء الحائط الذكي 7×1 7 مخارج في جهاز واحد… كهرباء وشحن لكل أجهزتك من…",
      "description": "مشترك كهرباء الحائط الذكي 7×1 7 مخارج في جهاز واحد… كهرباء وشحن لكل أجهزتك من غير زحمة أسلاك! ودّع زحمة المشترك والأسلاك الكتير، واستمتع بتنظيم أجهزتك مع مشترك كهرباء الحائط الذكي 7×1، اللي بيجمع بين مخارج الكهرباء التقليدية ومنافذ شحن USB وType-C في تصميم عملي ومدمج، علشان تقدر تشغّل وتشحن أكتر من جهاز في نفس الوقت بكل سهولة. ⭐ أهم المميزات ✅ 7 مخارج في جهاز واحد: مزود بـ 2 فيشة كهرباء + 4 مخارج USB + مخرج Type-C لتوصيل وشحن أجهزتك المختلفة. ✅ قدرة كهربائية تصل إلى 2500 وات: يدعم تشغيل الأجهزة الكهربائية المتوافقة بحد أقصى 2500 وات و10 أمبير. ✅ شحن USB عملي: مخارج USB بقدرة خرج إجمالية معلنة تصل إلى 5V/2.1A لشحن الموبايلات والإكسسوارات الإلكترونية. ✅ مدخل Type-C: منفذ إضافي مناسب للأجهزة وك",
      "specs": [
        {
          "label": "الخيار",
          "value": "مستوردة"
        }
      ]
    },
    {
      "id": "sk-6a897998b025430898b643d2",
      "sku": "ZD6POLd",
      "source": "safka",
      "name": "كشاف فلاش ماكس المغناطيس",
      "category": "power",
      "price": 350,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1787394495429-E3951EA8-A069-4165-83D6-B06DB810602E.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1787394495429-E3951EA8-A069-4165-83D6-B06DB810602E.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1787394495430-F4738EED-A350-4F72-9D6F-4029C376BF32.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1787394495431-6d20433e-c622-43b0-b268-a5d7d9d576c7.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1787394495431-52968c02-db3c-4522-a272-82d5414deb63.webp"
      ],
      "tagline": "🔦 كشاف فلاش ماكس المغناطيسي لو بتدور على إضاءة قوية وعملية تقدر تعتمد عليها ف…",
      "description": "🔦 كشاف فلاش ماكس المغناطيسي لو بتدور على إضاءة قوية وعملية تقدر تعتمد عليها في أي وقت، كشاف فلاش ماكس المغناطيسي هو الحل المناسب 💡 تصميم عملي ومحمول، مع بطارية داخلية 1200mAh وشحن سريع عن طريق Type-C، وتقدر تستخدمه في البيت، العربية، الورشة، الرحلات أو وقت انقطاع الكهرباء. ⚡ أهم المميزات: 🔋 بطارية داخلية 1200mAh 🔌 شحن Type-C لسهولة وسرعة الشحن 💡 5 مستويات للإضاءة حسب احتياجك 🔆 أوضاع إضاءة متعددة: قوية – متوسطة – ضعيفة – وميض سريع – وميض بطيء 🧲 مغناطيس مدمج للتثبيت على الأسطح المعدنية 🪝 خطاف مخفي لتعليقه في الأماكن المختلفة 💧 مقاوم لرذاذ المياه ومناسب للاستخدام اليومي 📏 تصميم نحيف ومحمول وسهل التخزين 🚗 مناسب للعربية، المنزل، الورشة، التخييم والطوارئ 📦 محتويات العلبة: 1 × كشاف فلاش",
      "specs": [
        {
          "label": "الخيار",
          "value": "مستورد"
        }
      ]
    },
    {
      "id": "sk-6a7ca6f642d4b8fe405fb58d",
      "sku": "gL7REVx",
      "source": "safka",
      "name": "الشاحن الآمن الذكي – smart safe charger",
      "category": "power",
      "price": 700,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1792934251130-C19D47C6-6BF2-44FF-9407-0DABD46CAA42.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1792934251130-C19D47C6-6BF2-44FF-9407-0DABD46CAA42.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1792934251132-E174C8FC-0DB9-4B24-AC6C-1E6CA74EB14C.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1792934251132-IMG_2798.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1792934251132-IMG_2792.webp"
      ],
      "tagline": "جهاز فاصل الشحن التلقائي وحماية البطارية اشحن أجهزتك براحة بال من غير ما تقلق…",
      "description": "جهاز فاصل الشحن التلقائي وحماية البطارية اشحن أجهزتك براحة بال من غير ما تقلق من استمرار الشحن بعد اكتمال البطارية! جهاز عملي بيفصل توصيل الشحن تلقائيًا بعد اكتماله، علشان يساعدك تتجنب استمرار الشحن لفترات طويلة، ومناسب لمختلف الأجهزة اللي بتشتغل بمنفذ Type-C. المميزات فصل تلقائي للشحن: بيفصل التوصيل تلقائيًا بعد اكتمال شحن الجهاز. وضعين للشحن: تقدر تختار بينهم بضغطة زر واحدة. المؤشر الأزرق: مخصص للموبايلات والتابلت، وبيفصل بعد اكتمال الشحن بحوالي 10–50 دقيقة. المؤشر الأخضر: مناسب للسماعات والباور بانك والأجهزة الإلكترونية المتوافقة. تصميم صغير وخفيف: سهل الحمل والاستخدام في أي مكان. توصيل Type-C: متوافق مع أجهزة الشحن اللي بتدعم المنفذ ده. الاستخدامات الهواتف المحمولة. الأجهزة اللوحية. سماع",
      "specs": [
        {
          "label": "الخيار",
          "value": "مستورد"
        }
      ]
    },
    {
      "id": "sk-6a3c6797b2dfdec2ecb4145d",
      "sku": "wm2cS7U",
      "source": "safka",
      "name": "كيبورد لاسلكي ذكي 3×1 للتحكم الكامل",
      "category": "accessories",
      "price": 500,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1782343650619-81417.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1782343650619-81417.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1782343650620-81418.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1782343650620-81351.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1782343650620-81350.webp"
      ],
      "tagline": "كيبورد لاسلكي ذكي 3×1 للتحكم الكامل 🔥 تحكم كامل في جميع أجهزتك من راحة يدك اس…",
      "description": "كيبورد لاسلكي ذكي 3×1 للتحكم الكامل 🔥 تحكم كامل في جميع أجهزتك من راحة يدك استمتع بتجربة استخدام أكثر ذكاءً وسهولة مع كيبورد لاسلكي ذكي 3×1 للتحكم الكامل، الجهاز الذي يجمع بين الكيبورد اللاسلكي والماوس الهوائي ووحدة التحكم الذكية في تصميم واحد مدمج وأنيق. سواء كنت تستخدم شاشة سمارت، Android TV Box، لاب توب، كمبيوتر أو بروجكتور، ستحصل على تحكم سريع وسلس من أي مكان داخل الغرفة دون الحاجة إلى عدة أجهزة تحكم. ✨ المميزات ✅ 3 وظائف في جهاز واحد: كيبورد + ماوس هوائي + ريموت تحكم ✅ اتصال لاسلكي قوي وثابت بتقنية 2.4GHz ✅ مدى تشغيل يصل إلى 10 أمتار ✅ لوحة مفاتيح كاملة للكتابة السريعة والبحث بسهولة ✅ أزرار اختصار للتحكم بالصوت والوسائط ✅ تصميم مريح وخفيف الوزن للاستخدام الطويل ✅ استجابة سريعة بدون تأخ",
      "specs": [
        {
          "label": "الخيار",
          "value": "مستورد"
        }
      ]
    },
    {
      "id": "sk-68e98a7fd7c301f205b6d68a",
      "sku": "INAa9j4",
      "source": "safka",
      "name": "باور بانك 3x1 ديجتال",
      "category": "power",
      "price": 900,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1779095879267-IMG_0459.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1779095879267-IMG_0459.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1768769978376-431192.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1768769978377-431193.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1768769978377-429957.webp"
      ],
      "tagline": "🔋 باور بانك 3×1 لاسلكي – الجيل الجديد من الشحن السريع!",
      "description": "🔋 باور بانك 3×1 لاسلكي – الجيل الجديد من الشحن السريع! ⚡ خليك دايمًا متصل من غير ما تقلق على بطاريتك! 💼 باور بانك أنيق وعصري بيجمع بين القوة والتكنولوجيا في تصميم صغير وسهل الحمل. ✨ المميزات: ✅ 3 في 1 – مزود بكابلات مدمجة لكل الأجهزة (Type-C، Lightning، Micro، ). ✅ سعة ضخمة 10000mAh 🔋 تشحن موبايلك أكتر من مرة بكل راحة. ✅ شاشة رقمية LED بتعرض نسبة الشحن بدقة. ✅ تصميم أنيق ومتين بخامات عالية الجودة وشكل عصري يناسب كل الأذواق. ✅ متوافق مع كل الأجهزة – سواء أندرويد أو آيفون. ✅ حماية ذكية من الشحن الزائد والحرارة العالية. ٣٦w 5v-12v",
      "specs": [
        {
          "label": "الخيار",
          "value": "10,000 mAh"
        }
      ]
    },
    {
      "id": "sk-68ad161fc3315c9e3d9c553f",
      "sku": "a7Powl6",
      "source": "safka",
      "name": "حامل موبايل مغناطيسي بالشفط 4×1",
      "category": "accessories",
      "price": 250,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1772265813877-IMG_7029.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1772265813877-IMG_7029.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1756175673612-Ha8da0688b6a746ef8a82426a45cbfcfbq.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1756175673613-Hb3cd2da8036f47908fcd8fcfe004b2797.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1756175673614-Hdb1f8f3cbae44a3389e5c840c8cbd38el.webp"
      ],
      "tagline": "📱 حامل موبايل مغناطيسي 4×1 خليك دايمًا مستريح وإيديك فاضية مع الحامل المغناطي…",
      "description": "📱 حامل موبايل مغناطيسي 4×1 خليك دايمًا مستريح وإيديك فاضية مع الحامل المغناطيسي العملي اللي بيتثبت بقوة على أي سطح أملس زي المطبخ، الحمام، المكتب أو حتى العربية. ✨ المميزات: 🧲 مغناطيس قوي مزدوج يمسك الموبايل بثبات من غير ما يقع. 🌀 كوب شفط قوي بيلزق على أي سطح أملس ويثبت زي الصخرة. 🔄 قابل للطي والتمديد عشان تظبط الزاوية والارتفاع اللي يناسبك. 🎯 متعدد الاستخدامات : مثالي وانت بتطبخ، في الحمام، على المكتب أو جوه العربية. 🎁 جاي معاك قطعتين مغناطيس و مفتاح سداسي للتثبيت السهل. 💡 صغير، عملي وسهل التنقل بيه، هيكون رفيقك في أي مكان!",
      "specs": [
        {
          "label": "الخيار",
          "value": "مستورد"
        }
      ]
    },
    {
      "id": "sk-67c9f72af55a506a866b5c92",
      "sku": "Ozm5lJ2",
      "source": "safka",
      "name": "شاحن سيارة رباعي - سحب تلقائي",
      "category": "power",
      "price": 600,
      "image": "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1771073121242-IMG_6368.webp",
      "gallery": [
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/1771073121242-IMG_6368.webp",
        "https://safka.fra1.cdn.digitaloceanspaces.com/media/products/f_image_571914.2909756547_1749663409810_شاحن سيارة رباعي - سحب تلقائي.jpg"
      ],
      "tagline": "شاحن العربية الرباعي القابل للسحب هو الحل الأمثل لشحن أجهزتك بسهولة وأنت في ال…",
      "description": "شاحن العربية الرباعي القابل للسحب هو الحل الأمثل لشحن أجهزتك بسهولة وأنت في الطريق. تصميمه أنيق ومتين، وبييجي بكابلين مدمجين يدعموا الآيفون والأندرويد، بالإضافة لمنفذين تقدر توصل فيهم كابلات تانية، يعني تقدر تشحن 4 أجهزة في نفس الوقت! المميزات: بيدعم الشحن السريع كابلات قابلة للسحب تمنع تشابك الأسلاك وتحافظ على ترتيب العربية. رأس مرنة 180° تناسب أي وضعية استخدام. خامات متينة تضمن عمر افتراضي طويل. ثبات عالي وأداء مستقر أثناء القيادة. شاحن عملي وموفر للمساحة، هيخلي شحن أجهزتك في العربية أسهل وأسرع!",
      "specs": [
        {
          "label": "الخيار",
          "value": "شحن سريع"
        }
      ]
    },
    {
      "id": "tg-21747",
      "sku": "EG0105030MBGS00",
      "source": "taager",
      "supplier_product_id": "21747",
      "manual": true,
      "name": "باور بانك 10,000 مللي أمبير",
      "category": "power",
      "price": 550,
      "image": "assets/img/products/taager-21747.jpg",
      "gallery": [
        "assets/img/products/taager-21747.jpg"
      ],
      "tagline": "",
      "description": "باور بانك 10,000 مللي أمبير لشحن موبايلك وانت بره البيت.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG0105030MBGS00"
        }
      ]
    },
    {
      "id": "tg-21757",
      "sku": "EG010103HLL06",
      "source": "taager",
      "supplier_product_id": "21757",
      "manual": true,
      "name": "حامل لاب توب معدني قابل للطي",
      "category": "accessories",
      "price": 250,
      "image": "assets/img/products/taager-21757.jpg",
      "gallery": [
        "assets/img/products/taager-21757.jpg"
      ],
      "tagline": "",
      "description": "حامل لاب توب معدني قابل للطي بيرفع اللاب لزاوية مريحة.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010103HLL06"
        }
      ]
    },
    {
      "id": "tg-21601",
      "sku": "EG010403CSA99",
      "source": "taager",
      "supplier_product_id": "21601",
      "manual": true,
      "name": "جهاز كشف الكاميرات المخفية",
      "category": "accessories",
      "price": 865,
      "image": "assets/img/products/taager-21601.jpg",
      "gallery": [
        "assets/img/products/taager-21601.jpg"
      ],
      "tagline": "",
      "description": "جهاز صغير بيكشف كاميرات المراقبة المخفية في الأوض والفنادق.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010403CSA99"
        }
      ]
    },
    {
      "id": "tg-20582",
      "sku": "EG010401WSJA99",
      "source": "taager",
      "supplier_product_id": "20582",
      "manual": true,
      "name": "مكبر صوت بلوتوث محمول WSJAR",
      "category": "audio",
      "price": 500,
      "image": "assets/img/products/taager-20582.jpg",
      "gallery": [
        "assets/img/products/taager-20582.jpg"
      ],
      "tagline": "",
      "description": "مكبر صوت بلوتوث صغير تقدر تاخده معاك في أي مكان.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401WSJA99"
        }
      ]
    },
    {
      "id": "tg-17389",
      "sku": "EG010102RENB000",
      "source": "taager",
      "supplier_product_id": "17389",
      "manual": true,
      "name": "سماعة ايربودز رينو - اسود",
      "category": "audio",
      "price": 530,
      "image": "assets/img/products/taager-17389.jpg",
      "gallery": [
        "assets/img/products/taager-17389.jpg"
      ],
      "tagline": "",
      "description": "سماعة ايربودز لاسلكية لون اسود بعلبة شحن.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010102RENB000"
        }
      ]
    },
    {
      "id": "tg-17017",
      "sku": "EG010102AG0000",
      "source": "taager",
      "supplier_product_id": "17017",
      "manual": true,
      "name": "سماعة جيمنج Iron Pods",
      "category": "audio",
      "price": 860,
      "image": "assets/img/products/taager-17017.jpg",
      "gallery": [
        "assets/img/products/taager-17017.jpg"
      ],
      "tagline": "",
      "description": "سماعة جيمنج لاسلكية Iron Pods.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010102AG0000"
        }
      ]
    },
    {
      "id": "tg-17452",
      "sku": "EG0105030MJ3500",
      "source": "taager",
      "supplier_product_id": "17452",
      "manual": true,
      "name": "باور بانك مغناطيسي MJ-35",
      "category": "power",
      "price": 1095,
      "image": "assets/img/products/taager-17452.jpg",
      "gallery": [
        "assets/img/products/taager-17452.jpg"
      ],
      "tagline": "",
      "description": "باور بانك مغناطيسي بيتلزق في ظهر الموبايل ويشحنه لاسلكي.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG0105030MJ3500"
        }
      ]
    },
    {
      "id": "tg-17647",
      "sku": "EG010301R36000",
      "source": "taager",
      "supplier_product_id": "17647",
      "manual": true,
      "hidden": true,
      "hidden_at": "2026-12-27",
      "hidden_reason": "مش لاقيينه في كتالوج تاجر (اتأكد ٢٧ ديسمبر ٢٠٢٦): صفحة المنتج فاضية والبحث مبيرجعش نتيجة.",
      "name": "جهاز ألعاب فيديو R36",
      "category": "gaming",
      "price": 1790,
      "image": "assets/img/products/taager-17647.jpg",
      "gallery": [
        "assets/img/products/taager-17647.jpg"
      ],
      "tagline": "",
      "description": "جهاز ألعاب فيديو محمول R36 فيه ألعاب جاهزة.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010301R36000"
        }
      ]
    },
    {
      "id": "tg-20631",
      "sku": "EG010403WTFK99",
      "source": "taager",
      "supplier_product_id": "20631",
      "manual": true,
      "name": "طقم واكي توكي للأطفال (قطعتين)",
      "category": "gaming",
      "price": 1200,
      "image": "assets/img/products/taager-20631.jpg",
      "gallery": [
        "assets/img/products/taager-20631.jpg"
      ],
      "tagline": "",
      "description": "طقم واكي توكي للأطفال، قطعتين بيتكلموا بيهم من بعيد.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010403WTFK99"
        }
      ]
    },
    {
      "id": "tg-20569",
      "sku": "EG0103039F00",
      "source": "taager",
      "supplier_product_id": "20569",
      "manual": true,
      "name": "بروجيكتور واي فاي",
      "category": "accessories",
      "price": 2250,
      "image": "assets/img/products/taager-20569.jpg",
      "gallery": [
        "assets/img/products/taager-20569.jpg"
      ],
      "tagline": "",
      "description": "بروجيكتور واي فاي بتوصل بيه الموبايل وتعرض على الحيطة.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG0103039F00"
        }
      ]
    },
    {
      "id": "tg-15693",
      "sku": "EG010303WF00",
      "source": "taager",
      "supplier_product_id": "15693",
      "manual": true,
      "name": "بروجيكتور محمول 1080P",
      "category": "accessories",
      "price": 1995,
      "image": "assets/img/products/taager-15693.jpg",
      "gallery": [
        "assets/img/products/taager-15693.jpg"
      ],
      "tagline": "",
      "description": "بروجيكتور محمول بدقة 1080P للعرض في البيت أو الرحلات.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010303WF00"
        }
      ]
    },
    {
      "id": "tg-3866",
      "sku": "010102SAM906",
      "source": "taager",
      "supplier_product_id": "3866",
      "manual": true,
      "name": "سماعة لاسلكية F9 Pro Plus",
      "category": "audio",
      "price": 370,
      "image": "assets/img/products/taager-3866.jpg",
      "gallery": [
        "assets/img/products/taager-3866.jpg"
      ],
      "tagline": "",
      "description": "سماعة لاسلكية F9 Pro Plus بعلبة شحن.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "010102SAM906"
        }
      ]
    },
    {
      "id": "tg-17431",
      "sku": "EG010301N321000",
      "source": "taager",
      "supplier_product_id": "17431",
      "manual": true,
      "name": "موبايل Nokia 3210 بشريحتين",
      "category": "phones",
      "price": 780,
      "image": "assets/img/products/taager-17431.jpg",
      "gallery": [
        "assets/img/products/taager-17431.jpg"
      ],
      "tagline": "",
      "description": "موبايل نوكيا 3210 بشريحتين، موديل كلاسيكي.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010301N321000"
        }
      ]
    },
    {
      "id": "tg-17390",
      "sku": "EG010102RENG000",
      "source": "taager",
      "supplier_product_id": "17390",
      "manual": true,
      "name": "سماعة ايربودز رينو - اسود ذهبي",
      "category": "audio",
      "price": 690,
      "image": "assets/img/products/taager-17390.jpg",
      "gallery": [
        "assets/img/products/taager-17390.jpg"
      ],
      "tagline": "",
      "description": "سماعة ايربودز لاسلكية لون اسود ذهبي بعلبة شحن.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010102RENG000"
        }
      ]
    },
    {
      "id": "tg-16653",
      "sku": "EG010503AMJ1000",
      "source": "taager",
      "supplier_product_id": "16653",
      "manual": true,
      "name": "باور بانك مغناطيسي 20,000 مللي أمبير",
      "category": "power",
      "price": 975,
      "image": "assets/img/products/taager-16653.jpg",
      "gallery": [
        "assets/img/products/taager-16653.jpg"
      ],
      "tagline": "",
      "description": "باور بانك مغناطيسي 20,000 مللي أمبير للشحن اللاسلكي.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010503AMJ1000"
        }
      ]
    },
    {
      "id": "tg-16131",
      "sku": "EG010401MS0000",
      "source": "taager",
      "supplier_product_id": "16131",
      "manual": true,
      "name": "سبيكر الدبدوب الكيوت",
      "category": "audio",
      "price": 425,
      "image": "assets/img/products/taager-16131.jpg",
      "gallery": [
        "assets/img/products/taager-16131.jpg"
      ],
      "tagline": "",
      "description": "سبيكر بلوتوث على شكل دبدوب كيوت، هدية للأطفال.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401MS0000"
        }
      ]
    },
    {
      "id": "tg-16130",
      "sku": "EG010401SA0000",
      "source": "taager",
      "supplier_product_id": "16130",
      "manual": true,
      "name": "سبيكر رائد الفضاء",
      "category": "audio",
      "price": 550,
      "image": "assets/img/products/taager-16130.jpg",
      "gallery": [
        "assets/img/products/taager-16130.jpg"
      ],
      "tagline": "",
      "description": "سبيكر بلوتوث على شكل رائد فضاء، ديكور وسماعة في نفس الوقت.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401SA0000"
        }
      ]
    },
    {
      "id": "tg-16052",
      "sku": "EG010102SO90B0",
      "source": "taager",
      "supplier_product_id": "16052",
      "manual": true,
      "name": "سماعة ساوند كور",
      "category": "audio",
      "price": 740,
      "image": "assets/img/products/taager-16052.jpg",
      "gallery": [
        "assets/img/products/taager-16052.jpg"
      ],
      "tagline": "",
      "description": "سماعة ساوند كور لاسلكية بعلبة شحن.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010102SO90B0"
        }
      ]
    },
    {
      "id": "tg-15826",
      "sku": "EG0104015IN10",
      "source": "taager",
      "supplier_product_id": "15826",
      "manual": true,
      "name": "سماعة بلوتوث وراديو 5 في 1",
      "category": "audio",
      "price": 700,
      "image": "assets/img/products/taager-15826.jpg",
      "gallery": [
        "assets/img/products/taager-15826.jpg"
      ],
      "tagline": "",
      "description": "سماعة بلوتوث فيها راديو و5 وظائف في جهاز واحد.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG0104015IN10"
        }
      ]
    },
    {
      "id": "tg-15749",
      "sku": "EG010401QGUN9",
      "source": "taager",
      "supplier_product_id": "15749",
      "manual": true,
      "name": "سبيكر مغناطيسي صغير",
      "category": "audio",
      "price": 420,
      "image": "assets/img/products/taager-15749.jpg",
      "gallery": [
        "assets/img/products/taager-15749.jpg"
      ],
      "tagline": "",
      "description": "سبيكر مغناطيسي صغير بيتلزق على أي حديدة.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401QGUN9"
        }
      ]
    },
    {
      "id": "tg-15620",
      "sku": "EG010403XLNE00",
      "source": "taager",
      "supplier_product_id": "15620",
      "manual": true,
      "name": "جرس باب ذكي بكاميرا HD",
      "category": "accessories",
      "price": 1195,
      "image": "assets/img/products/taager-15620.jpg",
      "gallery": [
        "assets/img/products/taager-15620.jpg"
      ],
      "tagline": "",
      "description": "جرس باب لاسلكي بكاميرا HD ورؤية ليلية، بتشوف مين على الباب من الموبايل.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010403XLNE00"
        }
      ]
    },
    {
      "id": "tg-15451",
      "sku": "EG010301HXACE4",
      "source": "taager",
      "supplier_product_id": "15451",
      "manual": true,
      "name": "موبايل ACE FE4 بشريحتين",
      "category": "phones",
      "price": 770,
      "image": "assets/img/products/taager-15451.jpg",
      "gallery": [
        "assets/img/products/taager-15451.jpg"
      ],
      "tagline": "",
      "description": "موبايل ACE FE4 كلاسيكي بشريحتين.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010301HXACE4"
        }
      ]
    },
    {
      "id": "tg-15124",
      "sku": "EG010601HX1m00",
      "source": "taager",
      "supplier_product_id": "15124",
      "manual": true,
      "name": "ايربودز وساعة ديزني",
      "category": "audio",
      "price": 655,
      "image": "assets/img/products/taager-15124.jpg",
      "gallery": [
        "assets/img/products/taager-15124.jpg"
      ],
      "tagline": "",
      "description": "ايربودز لاسلكية مع ساعة ديزني، طقم للأطفال.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010601HX1m00"
        }
      ]
    },
    {
      "id": "tg-14965",
      "sku": "EG010401HX0000",
      "source": "taager",
      "supplier_product_id": "14965",
      "manual": true,
      "name": "راديو كلاسيكي M123",
      "category": "audio",
      "price": 750,
      "image": "assets/img/products/taager-14965.jpg",
      "gallery": [
        "assets/img/products/taager-14965.jpg"
      ],
      "tagline": "",
      "description": "راديو كلاسيكي M123 بتصميم قديم وشكل أنيق.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401HX0000"
        }
      ]
    },
    {
      "id": "tg-14279",
      "sku": "EG010501TC0000",
      "source": "taager",
      "supplier_product_id": "14279",
      "manual": true,
      "name": "شاحن USB-C سريع 120 واط",
      "category": "power",
      "price": 465,
      "image": "assets/img/products/taager-14279.jpg",
      "gallery": [
        "assets/img/products/taager-14279.jpg"
      ],
      "tagline": "",
      "description": "شاحن USB-C سريع 120 واط بتقنية GaN.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010501TC0000"
        }
      ]
    },
    {
      "id": "tg-14229",
      "sku": "EG010703NK0000",
      "source": "taager",
      "supplier_product_id": "14229",
      "manual": true,
      "name": "جهاز ألعاب فيديو محمول",
      "category": "gaming",
      "price": 370,
      "image": "assets/img/products/taager-14229.jpg",
      "gallery": [
        "assets/img/products/taager-14229.jpg"
      ],
      "tagline": "",
      "description": "جهاز ألعاب فيديو محمول بيتوصل على التلفزيون.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010703NK0000"
        }
      ]
    },
    {
      "id": "tg-13978",
      "sku": "EG010402PY0000",
      "source": "taager",
      "supplier_product_id": "13978",
      "manual": true,
      "name": "كاميرا تصوير صغيرة",
      "category": "accessories",
      "price": 490,
      "image": "assets/img/products/taager-13978.jpg",
      "gallery": [
        "assets/img/products/taager-13978.jpg"
      ],
      "tagline": "",
      "description": "كاميرا تصوير صغيرة الحجم.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010402PY0000"
        }
      ]
    },
    {
      "id": "tg-12697",
      "sku": "EG010106AQZY99",
      "source": "taager",
      "supplier_product_id": "12697",
      "manual": true,
      "name": "خاتم التسبيح الالكتروني",
      "category": "accessories",
      "price": 650,
      "image": "assets/img/products/taager-12697.jpg",
      "gallery": [
        "assets/img/products/taager-12697.jpg"
      ],
      "tagline": "",
      "description": "خاتم تسبيح الكتروني بيعد التسبيح بدل العد في الإيد.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010106AQZY99"
        }
      ]
    },
    {
      "id": "tg-11385",
      "sku": "EG010106ABKL99",
      "source": "taager",
      "supplier_product_id": "11385",
      "manual": true,
      "name": "طابعة ملصقات صغيرة محمولة",
      "category": "accessories",
      "price": 780,
      "image": "assets/img/products/taager-11385.jpg",
      "gallery": [
        "assets/img/products/taager-11385.jpg"
      ],
      "tagline": "",
      "description": "طابعة ملصقات صغيرة محمولة بتطبع من الموبايل.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010106ABKL99"
        }
      ]
    },
    {
      "id": "tg-11299",
      "sku": "EG010101GAKL99",
      "source": "taager",
      "supplier_product_id": "11299",
      "manual": true,
      "name": "ساعة سمارت A56 Plus",
      "category": "watches",
      "price": 975,
      "image": "assets/img/products/taager-11299.jpg",
      "gallery": [
        "assets/img/products/taager-11299.jpg"
      ],
      "tagline": "",
      "description": "ساعة سمارت A56 Plus بشاشة كبيرة.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010101GAKL99"
        }
      ]
    },
    {
      "id": "tg-13602",
      "sku": "EG010206WB0000",
      "source": "taager",
      "supplier_product_id": "13602",
      "manual": true,
      "name": "عرض قطعتين طابعة ملصقات",
      "category": "accessories",
      "price": 1700,
      "image": "assets/img/products/taager-13602.jpg",
      "gallery": [
        "assets/img/products/taager-13602.jpg"
      ],
      "tagline": "",
      "description": "عرض قطعتين طابعة ملصقات صغيرة محمولة.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010206WB0000"
        }
      ]
    },
    {
      "id": "tg-12533",
      "sku": "EG010102VCNK99",
      "source": "taager",
      "supplier_product_id": "12533",
      "manual": true,
      "name": "سماعة لاسلكية M12",
      "category": "audio",
      "price": 320,
      "image": "assets/img/products/taager-12533.jpg",
      "gallery": [
        "assets/img/products/taager-12533.jpg"
      ],
      "tagline": "",
      "description": "سماعة لاسلكية M12 بعلبة شحن.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010102VCNK99"
        }
      ]
    },
    {
      "id": "tg-12387",
      "sku": "EG010106ASBU99",
      "source": "taager",
      "supplier_product_id": "12387",
      "manual": true,
      "name": "متعقب بلوتوث للشنط والمفاتيح",
      "category": "accessories",
      "price": 545,
      "image": "assets/img/products/taager-12387.jpg",
      "gallery": [
        "assets/img/products/taager-12387.jpg"
      ],
      "tagline": "",
      "description": "متعقب بلوتوث بيتعلق في المفاتيح أو الشنطة وتلاقيه من الموبايل.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010106ASBU99"
        }
      ]
    },
    {
      "id": "tg-12132",
      "sku": "EG010401XLU99",
      "source": "taager",
      "supplier_product_id": "12132",
      "manual": true,
      "name": "سبيكر Trendy G",
      "category": "audio",
      "price": 600,
      "image": "assets/img/products/taager-12132.jpg",
      "gallery": [
        "assets/img/products/taager-12132.jpg"
      ],
      "tagline": "",
      "description": "سبيكر بلوتوث Trendy G صغير الحجم.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401XLU99"
        }
      ]
    },
    {
      "id": "tg-11806",
      "sku": "EG010301AVOY99",
      "source": "taager",
      "supplier_product_id": "11806",
      "manual": true,
      "hidden": true,
      "hidden_at": "2026-12-27",
      "hidden_reason": "تاجر بيقول خارج المخزون (اتأكد ٢٧ ديسمبر ٢٠٢٦).",
      "name": "موبايل صغير بشريحتين",
      "category": "phones",
      "price": 2250,
      "image": "assets/img/products/taager-11806.jpg",
      "gallery": [
        "assets/img/products/taager-11806.jpg"
      ],
      "tagline": "",
      "description": "موبايل صغير الحجم بشريحتين.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010301AVOY99"
        }
      ]
    },
    {
      "id": "tg-11610",
      "sku": "EG010105DHAI99",
      "source": "taager",
      "supplier_product_id": "11610",
      "manual": true,
      "name": "اباجورة وشاحن لاسلكي",
      "category": "power",
      "price": 700,
      "image": "assets/img/products/taager-11610.jpg",
      "gallery": [
        "assets/img/products/taager-11610.jpg"
      ],
      "tagline": "",
      "description": "اباجورة وشاحن لاسلكي في جهاز واحد.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010105DHAI99"
        }
      ]
    },
    {
      "id": "tg-11612",
      "sku": "EG010504AJDI99",
      "source": "taager",
      "supplier_product_id": "11612",
      "manual": true,
      "name": "شاحن لاسلكي 5 في 1 بشكل عربية",
      "category": "power",
      "price": 1630,
      "image": "assets/img/products/taager-11612.jpg",
      "gallery": [
        "assets/img/products/taager-11612.jpg"
      ],
      "tagline": "",
      "description": "شاحن لاسلكي 5 في 1 على شكل عربية.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010504AJDI99"
        }
      ]
    },
    {
      "id": "tg-11300",
      "sku": "EG010101GPKL99",
      "source": "taager",
      "supplier_product_id": "11300",
      "manual": true,
      "name": "ساعة Haino Teko HW9 Mini",
      "category": "watches",
      "price": 870,
      "image": "assets/img/products/taager-11300.jpg",
      "gallery": [
        "assets/img/products/taager-11300.jpg"
      ],
      "tagline": "",
      "description": "ساعة Haino Teko HW9 Mini سمارت واتش.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010101GPKL99"
        }
      ]
    },
    {
      "id": "tg-11161",
      "sku": "EG010503PBOQ99",
      "source": "taager",
      "supplier_product_id": "11161",
      "manual": true,
      "hidden": true,
      "hidden_at": "2026-12-27",
      "hidden_reason": "تاجر بيقول خارج المخزون (اتأكد ٢٧ ديسمبر ٢٠٢٦).",
      "name": "باور بانك Joyroom 10,000 مللي أمبير",
      "category": "power",
      "price": 960,
      "image": "assets/img/products/taager-11161.jpg",
      "gallery": [
        "assets/img/products/taager-11161.jpg"
      ],
      "tagline": "",
      "description": "باور بانك Joyroom 10,000 مللي أمبير بكابل Lightning ومنفذ USB-A.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010503PBOQ99"
        }
      ]
    },
    {
      "id": "tg-11147",
      "sku": "EG010101QAZX99",
      "source": "taager",
      "supplier_product_id": "11147",
      "manual": true,
      "name": "ساعة T900 Ultra 2",
      "category": "watches",
      "price": 370,
      "image": "assets/img/products/taager-11147.jpg",
      "gallery": [
        "assets/img/products/taager-11147.jpg"
      ],
      "tagline": "",
      "description": "ساعة T900 Ultra 2 سمارت واتش.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010101QAZX99"
        }
      ]
    },
    {
      "id": "tg-11025",
      "sku": "EG010401JBLI99",
      "source": "taager",
      "supplier_product_id": "11025",
      "manual": true,
      "name": "سبيكر كاريوكي مع 2 مايك",
      "category": "audio",
      "price": 580,
      "image": "assets/img/products/taager-11025.jpg",
      "gallery": [
        "assets/img/products/taager-11025.jpg"
      ],
      "tagline": "",
      "description": "سبيكر كاريوكي مع 2 مايك هدية، للغناء في البيت.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401JBLI99"
        }
      ]
    },
    {
      "id": "tg-10655",
      "sku": "EG010106ZNPM99",
      "source": "taager",
      "supplier_product_id": "10655",
      "manual": true,
      "name": "دراع ألعاب 500 لعبة",
      "category": "gaming",
      "price": 610,
      "image": "assets/img/products/taager-10655.jpg",
      "gallery": [
        "assets/img/products/taager-10655.jpg"
      ],
      "tagline": "",
      "description": "دراع ألعاب الترند فيه 500 لعبة.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010106ZNPM99"
        }
      ]
    },
    {
      "id": "tg-10590",
      "sku": "EG010106ZNXM99",
      "source": "taager",
      "supplier_product_id": "10590",
      "manual": true,
      "name": "اتاري نينتندو بذراعين",
      "category": "gaming",
      "price": 630,
      "image": "assets/img/products/taager-10590.jpg",
      "gallery": [
        "assets/img/products/taager-10590.jpg"
      ],
      "tagline": "",
      "description": "اتاري نينتندو بذراعين، ألعاب قديمة على التلفزيون.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010106ZNXM99"
        }
      ]
    },
    {
      "id": "tg-9742",
      "sku": "EG010503PCOV99",
      "source": "taager",
      "supplier_product_id": "9742",
      "manual": true,
      "name": "باور بانك لاسلكي Earldom 15 واط",
      "category": "power",
      "price": 800,
      "image": "assets/img/products/taager-9742.jpg",
      "gallery": [
        "assets/img/products/taager-9742.jpg"
      ],
      "tagline": "",
      "description": "باور بانك مغناطيسي لاسلكي Earldom 15 واط.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010503PCOV99"
        }
      ]
    },
    {
      "id": "tg-9727",
      "sku": "EG010203VIDP99",
      "source": "taager",
      "supplier_product_id": "9727",
      "manual": true,
      "name": "سماعة رقبة Celebrat",
      "category": "audio",
      "price": 675,
      "image": "assets/img/products/taager-9727.jpg",
      "gallery": [
        "assets/img/products/taager-9727.jpg"
      ],
      "tagline": "",
      "description": "سماعة رقبة لاسلكية Celebrat بشريط مغناطيسي.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010203VIDP99"
        }
      ]
    },
    {
      "id": "tg-9723",
      "sku": "EG010203VIDV99",
      "source": "taager",
      "supplier_product_id": "9723",
      "manual": true,
      "name": "سماعة رقبة VIDVIE BT859",
      "category": "audio",
      "price": 420,
      "image": "assets/img/products/taager-9723.jpg",
      "gallery": [
        "assets/img/products/taager-9723.jpg"
      ],
      "tagline": "",
      "description": "سماعة رقبة لاسلكية VIDVIE BT859.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010203VIDV99"
        }
      ]
    },
    {
      "id": "tg-9726",
      "sku": "EG010502CHAR99",
      "source": "taager",
      "supplier_product_id": "9726",
      "manual": true,
      "name": "كابل شحن Joyroom 3 متر",
      "category": "accessories",
      "price": 300,
      "image": "assets/img/products/taager-9726.jpg",
      "gallery": [
        "assets/img/products/taager-9726.jpg"
      ],
      "tagline": "",
      "description": "كابل شحن سريع Joyroom من Type-C إلى Lightning بطول 3 متر.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010502CHAR99"
        }
      ]
    },
    {
      "id": "tg-9715",
      "sku": "EG010501ANKE99",
      "source": "taager",
      "supplier_product_id": "9715",
      "manual": true,
      "name": "شاحن Anker Nano 20 واط",
      "category": "power",
      "price": 600,
      "image": "assets/img/products/taager-9715.jpg",
      "gallery": [
        "assets/img/products/taager-9715.jpg"
      ],
      "tagline": "",
      "description": "شاحن Anker Nano 20 واط صغير الحجم.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010501ANKE99"
        }
      ]
    },
    {
      "id": "tg-9577",
      "sku": "EG010401AQWE99",
      "source": "taager",
      "supplier_product_id": "9577",
      "manual": true,
      "hidden": true,
      "hidden_at": "2026-12-27",
      "hidden_reason": "تاجر بيقول خارج المخزون (اتأكد ٢٧ ديسمبر ٢٠٢٦).",
      "name": "راديو مصحف ناطق 16 جيجا",
      "category": "audio",
      "price": 575,
      "image": "assets/img/products/taager-9577.jpg",
      "gallery": [
        "assets/img/products/taager-9577.jpg"
      ],
      "tagline": "",
      "description": "راديو مصحف ناطق 16 جيجا.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010401AQWE99"
        }
      ]
    },
    {
      "id": "tg-9255",
      "sku": "EG010102AABB99",
      "source": "taager",
      "supplier_product_id": "9255",
      "manual": true,
      "name": "سماعة Joyroom JR-T03S Pro",
      "category": "audio",
      "price": 330,
      "image": "assets/img/products/taager-9255.jpg",
      "gallery": [
        "assets/img/products/taager-9255.jpg"
      ],
      "tagline": "",
      "description": "سماعة Joyroom JR-T03S Pro لاسلكية.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "EG010102AABB99"
        }
      ]
    },
    {
      "id": "tg-3263",
      "sku": "010102M5EA06",
      "source": "taager",
      "supplier_product_id": "3263",
      "manual": true,
      "name": "سماعة ايربودز M5",
      "category": "audio",
      "price": 420,
      "image": "assets/img/products/taager-3263.jpg",
      "gallery": [
        "assets/img/products/taager-3263.jpg"
      ],
      "tagline": "",
      "description": "سماعة ايربودز M5 لاسلكية بعلبة شحن.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "010102M5EA06"
        }
      ]
    },
    {
      "id": "tg-2943",
      "sku": "010101FK8814",
      "source": "taager",
      "supplier_product_id": "2943",
      "manual": true,
      "name": "ساعة FK88",
      "category": "watches",
      "price": 800,
      "image": "assets/img/products/taager-2943.jpg",
      "gallery": [
        "assets/img/products/taager-2943.jpg"
      ],
      "tagline": "",
      "description": "ساعة FK88 سمارت واتش.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "010101FK8814"
        }
      ]
    },
    {
      "id": "tg-956",
      "sku": "01RBQP06",
      "source": "taager",
      "supplier_product_id": "956",
      "manual": true,
      "name": "سماعة Buds Q Pro",
      "category": "audio",
      "price": 235,
      "image": "assets/img/products/taager-956.jpg",
      "gallery": [
        "assets/img/products/taager-956.jpg"
      ],
      "tagline": "",
      "description": "سماعة Buds Q Pro لاسلكية بعلبة شحن.",
      "specs": [
        {
          "label": "كود المنتج",
          "value": "01RBQP06"
        }
      ]
    }
  ]
};
