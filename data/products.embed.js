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
    "last_sync": "2026-12-12T12:56:56.318Z"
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
      "name": "باور بانك فولتكس 10000 اسود",
      "category": "power",
      "price": 550,
      "image": "assets/img/products/taager-powerbank-voltix-10000.jpg",
      "gallery": [
        "assets/img/products/taager-powerbank-voltix-10000.jpg"
      ],
      "tagline": "باور بانك فولتكس بسعة 10000 مللي أمبير، لون أسود.",
      "description": "باور بانك فولتكس بسعة 10000 مللي أمبير بلون أسود، مع منفذ USB-C و PD للشحن. جاهز للاستخدام في الشنطة أو المكتب.",
      "specs": [
        {
          "label": "السعة",
          "value": "10000 مللي أمبير"
        },
        {
          "label": "اللون",
          "value": "أسود"
        },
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
      "name": "حامل لاب توب اسود معدني قابل للطي",
      "category": "accessories",
      "price": 250,
      "image": "assets/img/products/taager-laptop-stand-foldable.jpg",
      "gallery": [
        "assets/img/products/taager-laptop-stand-foldable.jpg"
      ],
      "tagline": "حامل لاب توب معدني أسود قابل للطي.",
      "description": "حامل لاب توب معدني بلون أسود، قابل للطي، بزوايا متعددة لمساحة عمل أريح.",
      "specs": [
        {
          "label": "المادة",
          "value": "معدن"
        },
        {
          "label": "اللون",
          "value": "أسود"
        },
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
      "image": "assets/img/products/taager-hidden-camera-detector.jpg",
      "gallery": [
        "assets/img/products/taager-hidden-camera-detector.jpg"
      ],
      "tagline": "جهاز محمول لكشف الكاميرات المخفية.",
      "description": "جهاز محمول لكشف الكاميرات المخفية، بمؤشرات إضاءة على الجهاز. حجم صغير ينفع تحمله معاك.",
      "specs": [
        {
          "label": "النوع",
          "value": "جهاز كشف محمول"
        },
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
      "name": "مكبر صوت بلوتوث لاسلكي محمول WSJAR L-025",
      "category": "audio",
      "price": 500,
      "image": "assets/img/products/taager-bluetooth-speaker-wsjar-l025.jpg",
      "gallery": [
        "assets/img/products/taager-bluetooth-speaker-wsjar-l025.jpg"
      ],
      "tagline": "مكبر صوت بلوتوث محمول WSJAR موديل L-025.",
      "description": "مكبر صوت بلوتوث لاسلكي محمول من WSJAR موديل L-025، بتصميم مربع وحزام للحمل.",
      "specs": [
        {
          "label": "الموديل",
          "value": "L-025"
        },
        {
          "label": "النوع",
          "value": "بلوتوث لاسلكي"
        },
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
      "name": "سماعة ايربودز رينو لون اسود ذهبي",
      "category": "audio",
      "price": 599,
      "image": "assets/img/products/taager-earbuds-reno-black.jpg",
      "gallery": [
        "assets/img/products/taager-earbuds-reno-black.jpg"
      ],
      "tagline": "سماعة ايربودز رينو، أسود ذهبي.",
      "description": "سماعة ايربودز رينو بلون أسود ذهبي، مع علبة شحن.",
      "specs": [
        {
          "label": "اللون",
          "value": "أسود ذهبي"
        },
        {
          "label": "النوع",
          "value": "ايربودز لاسلكية"
        },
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
      "name": "سماعة جيمنج IRON PODS",
      "category": "audio",
      "price": 860,
      "image": "assets/img/products/taager-gaming-earbuds-iron-pods.jpg",
      "gallery": [
        "assets/img/products/taager-gaming-earbuds-iron-pods.jpg"
      ],
      "tagline": "سماعة جيمنج IRON PODS بتصميم معدني.",
      "description": "سماعة جيمنج IRON PODS بتصميم معدني وعلبة شحن بإضاءة.",
      "specs": [
        {
          "label": "النوع",
          "value": "سماعة جيمنج"
        },
        {
          "label": "المادة",
          "value": "معدن"
        },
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
      "name": "باور بانك الاسلكي ماجسيف MJ-35",
      "category": "power",
      "price": 1095,
      "image": "assets/img/products/taager-magsafe-powerbank-mj35.jpg",
      "gallery": [
        "assets/img/products/taager-magsafe-powerbank-mj35.jpg"
      ],
      "tagline": "باور بانك لاسلكي ماجسيف MJ-35 بسعة 10000 مللي أمبير.",
      "description": "باور بانك لاسلكي ماجسيف MJ-35 بسعة 10000 مللي أمبير وشحن 22.5 وات، مع حلقة حمل.",
      "specs": [
        {
          "label": "السعة",
          "value": "10000 مللي أمبير"
        },
        {
          "label": "القدرة",
          "value": "22.5 وات"
        },
        {
          "label": "الشحن",
          "value": "لاسلكي ماجسيف"
        },
        {
          "label": "كود المنتج",
          "value": "EG0105030MJ3500"
        }
      ]
    }
  ]
};
