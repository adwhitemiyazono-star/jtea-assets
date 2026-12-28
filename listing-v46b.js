/* JAZZ & TEA — Catalogue typography v1.
   Translations from the existing product v2 catalogue.
   Applies to visible product cards only; names, prices, links and metadata remain unchanged in BASE. */
(() => {
  "use strict";
  const FEATURES = {
  "127152550": [
    "C’est si Bon",
    "ローズと柑橘香る釜炒り緑茶",
    "Pan-fired Green Tea with Rose & Citrus"
  ],
  "96282195": [
    "Joy To The World",
    "オレンジとバニラ香る冬のスパイス紅茶",
    "Winter Spiced Black Tea with Orange & Vanilla"
  ],
  "59617004": [
    "Someday My Prince Will Come",
    "ローズとバニラ香る紅茶",
    "Black Tea with Rose & Vanilla"
  ],
  "89485056": [
    "Velvet Moon",
    "倉敷産オリーブの深紅のハーブティー",
    "Crimson Herbal Tea with Kurashiki Olive"
  ],
  "74856155": [
    "La Vie en Rose",
    "花とスパイスの甘酸っぱいハーブティー",
    "Sweet-Tart Herbal Tea with Flowers & Spices"
  ],
  "74877726": [
    "The Good Life",
    "花束のように香る和紅茶",
    "Bouquet-Scented Japanese Black Tea"
  ],
  "82766124": [
    "Pretend",
    "ゆずとバニラ香るスパイスティー",
    "Spiced Tea with Yuzu & Vanilla"
  ],
  "40323525": [
    "A Lover’s Concerto",
    "ジュニパーベリーとミント香る紅茶",
    "Black Tea with Juniper Berry & Mint"
  ],
  "21932874": [
    "’S Wonderful",
    "華やかなフローラル紅茶",
    "Radiant Floral Black Tea"
  ],
  "23677313": [
    "Misty",
    "花々が香る甘やかなルイボスティー",
    "Sweet Floral Rooibos Tea"
  ],
  "52982172": [
    "Satin Doll",
    "ルビー色のハイビスカス＆ローズヒップティー",
    "Ruby Hibiscus & Rosehip Tea"
  ],
  "52979634": [
    "My Favorite Things",
    "アップルとシナモン香る紅茶",
    "Black Tea with Apple & Cinnamon"
  ],
  "52982366": [
    "No Moon at All",
    "バニラ香るケニア紅茶",
    "Kenyan Black Tea with Vanilla"
  ],
  "44788230": [
    "So What",
    "柑橘香るアールグレイ",
    "Citrus-Scented Earl Grey"
  ],
  "52979509": [
    "Autumn Leaves",
    "シナモンとアニス香るルイボスティー",
    "Rooibos Tea with Cinnamon & Anise"
  ],
  "82692342": [
    "Nica’s Dream",
    "ペッパーとカルダモン香る鉄観音烏龍茶",
    "Tieguanyin Oolong with Pepper & Cardamom"
  ],
  "44788494": [
    "By Myself",
    "クローブとオレンジ香るアッサム紅茶",
    "Assam Black Tea with Clove & Orange"
  ],
  "44794786": [
    "Nebulosa",
    "黒文字香るブレンド緑茶",
    "Green Tea with Kuromoji"
  ],
  "75521798": [
    "Impressions",
    "ローズマリーとラベンダー香るほうじ茶",
    "Hojicha with Rosemary & Lavender"
  ],
  "82692287": [
    "Black Orpheus",
    "カカオとベルガモット香る紅茶",
    "Black Tea with Cacao & Bergamot"
  ],
  "52982182": [
    "Stella by Starlight",
    "花と果実のハーブティー",
    "Herbal Tea with Flowers & Fruit"
  ],
  "40324011": [
    "My Funny Valentine",
    "ベルガモットとラベンダー香るダージリン紅茶",
    "Darjeeling Black Tea with Bergamot & Lavender"
  ],
  "24173007": [
    "Over the Rainbow",
    "ベルガモットとミント香る緑茶アールグレイ",
    "Green Tea Earl Grey with Bergamot & Mint"
  ],
  "75521748": [
    "Blue Giant",
    "レモングラスと果実を重ねた和紅茶",
    "Japanese Black Tea with Lemongrass & Fruit"
  ],
  "52979590": [
    "Sunrise",
    "アップルとカモミール香る白茶",
    "White Tea with Apple & Chamomile"
  ],
  "74878130": [
    "Old Folks",
    "豊かなコクと深い余韻の中国紅茶",
    "Rich, Deep Chinese Black Tea Blend"
  ],
  "24172856": [
    "Fly Me to the Moon",
    "ジャスミンと花々が香る紅茶",
    "Black Tea with Jasmine & Flowers"
  ],
  "74876705": [
    "Blue Moon",
    "ゆずとミント香る釜炒り緑茶",
    "Pan-Fired Green Tea with Yuzu & Mint"
  ],
  "40274439": [
    "Take Five",
    "アッサムとダージリンのブレンド紅茶",
    "Assam & Darjeeling Black Tea Blend"
  ],
  "59618996": [
    "Mona Lisa",
    "ローズと龍眼を重ねた白茶",
    "White Tea with Rose & Longan"
  ],
  "82692283": [
    "Cool Struttin’",
    "2種類のペッパーが香るスパイス紅茶",
    "Spiced Black Tea with Two Peppers"
  ],
  "59618071": [
    "Tennessee Waltz",
    "ラベンダーとマジョラム香るほうじ茶",
    "Hojicha with Lavender & Marjoram"
  ],
  "52979260": [
    "Feeling Good",
    "カルダモンとジンジャー香るスパイス紅茶",
    "Spiced Black Tea with Cardamom & Ginger"
  ],
  "44794077": [
    "Night and Day",
    "ジャスミンと黒文字が香る緑茶",
    "Green Tea with Jasmine & Kuromoji"
  ],
  "115593287": [
    "Golden Era",
    "3種類のお茶が奏でるティーギフト",
    "Elegant Tea Gift — Three Original Blends"
  ],
  "115593148": [
    "Night Out",
    "夜を彩る3種類のティーギフト",
    "Three Tea Blends for the Evening"
  ],
  "115592962": [
    "Soft Mood",
    "穏やかな時間を贈る3種類のティーギフト",
    "Three Tea Blends for a Quiet Moment"
  ],
  "72317568": [
    "お茶の定期便",
    "季節のおすすめ3種類・個包装18杯分【毎月・1年間】",
    "Monthly Tea Subscription — 18 Cups, 3 Seasonal Blends, 1 Year"
  ],
  "72317795": [
    "お茶の定期便",
    "季節のおすすめ5種類・40杯分【毎月・1年間】",
    "Monthly Tea Subscription — 40 Cups, 5 Seasonal Blends, 1 Year"
  ],
  "71014626": [
    "Tea Tasting",
    "お試しティーバッグ1個【Aタイプ】",
    "Single-Serving Tea Bag — Type A"
  ],
  "106199738": [
    "Tea Tasting",
    "お試しティーバッグ1個【Bタイプ】",
    "Single-Serving Tea Bag — Type B"
  ],
  "106200913": [
    "Tea Tasting",
    "お試しティーバッグ1個【Cタイプ】",
    "Single-Serving Tea Bag — Type C"
  ],
  "127506287": [
    "Tea Tasting",
    "お試し茶葉1杯分（2g）【Aタイプ】",
    "Single-Serving Loose Leaf Tea (2 g) — Type A"
  ],
  "169911807": [
    "Tea Tasting",
    "お試し茶葉1杯分（2g）【Bタイプ】",
    "Single-Serving Loose Leaf Tea (2 g) — Type B"
  ],
  "169911853": [
    "Tea Tasting",
    "お試し茶葉1杯分（2g）【Cタイプ】",
    "Single-Serving Loose Leaf Tea (2 g) — Type C"
  ],
  "42211724": [
    "ティーバッグ5種類",
    "BOXギフト",
    "Five Tea Bags — Gift Box"
  ],
  "33053512": [
    "ティーバッグ10種類",
    "専用BOXギフト",
    "Ten Tea Bags — Signature Gift Box"
  ],
  "33053369": [
    "ティーバッグ2種類",
    "巾着入りプチギフト",
    "Two Tea Bags — Drawstring Gift"
  ],
  "164034019": [
    "20種類のティーコレクション",
    "ブレンドティー飲み比べセット",
    "Twenty Original Blends — Tea Tasting Collection"
  ],
  "84806708": [
    "ブック型ギフトボックス",
    "Sサイズ・ホワイト",
    "White Book-Shaped Gift Box — Size S"
  ],
  "84719997": [
    "ブック型ギフトボックス",
    "Mサイズ・ブラック",
    "Black Book-Shaped Gift Box — Size M"
  ],
  "89473791": [
    "100種類のブレンドティー飲み比べ",
    "個包装ティーバッグセット",
    "100 Original Blends — Individually Wrapped Tea Bag Collection"
  ],
  "79776077": [
    "Namaskaram",
    "シナモンとカルダモン香るスパイスティー",
    "Spiced Tea with Cinnamon & Cardamom"
  ],
  "114262076": [
    "Breezin’",
    "エルダーフラワーと柑橘香るハーブティー",
    "Herbal Tea with Elderflower & Citrus"
  ],
  "74877433": [
    "Stardust",
    "エルダーフラワーとベルガモット香るグリーンルイボスティー",
    "Green Rooibos with Elderflower & Bergamot"
  ],
  "74855104": [
    "Lotus Blossom",
    "蓮の花が香る和紅茶と緑茶",
    "Japanese Black & Green Tea with Lotus"
  ],
  "59618953": [
    "What A Wonderful World",
    "カモミール香るまろやかなほうじ茶",
    "Mellow Hojicha with Chamomile"
  ],
  "82692352": [
    "Caravan",
    "花とスパイスが香る白茶",
    "White Tea with Flowers & Spices"
  ],
  "52982196": [
    "Dolphin Dance",
    "黒文字とミント香るハーブティー",
    "Herbal Tea with Kuromoji & Mint"
  ],
  "40323964": [
    "Blue Train",
    "黒豆とハトムギの香ばしいほうじ茶",
    "Roasted Green Tea with Black Soybean & Job’s Tears"
  ],
  "59617030": [
    "Moonlight Serenade",
    "バニラとラベンダー香るアッサム紅茶",
    "Assam Black Tea with Vanilla & Lavender"
  ],
  "59619007": [
    "Lady Bird",
    "華やかな香りの烏龍茶＆紅茶",
    "Aromatic Oolong & Black Tea"
  ],
  "59619044": [
    "Waltz for Debby",
    "花々が香る台湾烏龍茶",
    "Taiwanese Oolong with Flowers"
  ],
  "59618968": [
    "As Time Goes By",
    "2種類のミント香るほうじ茶",
    "Hojicha with Two Mints"
  ],
  "59618983": [
    "Que Sera, Sera",
    "柑橘とハーブが香る白茶",
    "White Tea with Citrus & Herbs"
  ],
  "44795718": [
    "If I’m Lucky",
    "ミントと花々が香る青いハーブティー",
    "Blue Herbal Tea with Mint & Flowers"
  ],
  "24172715": [
    "Smile",
    "花と果実の甘酸っぱいハーブティー",
    "Sweet-Tart Herbal Tea with Flowers & Fruit"
  ],
  "24172792": [
    "Good Morning",
    "ミントとローズマリー香る紅茶",
    "Black Tea with Mint & Rosemary"
  ],
  "82692388": [
    "True Blue",
    "岡山産黒豆とハトムギのブレンドティー",
    "Black Soybean & Job’s Tears Blend from Okayama"
  ],
  "59618976": [
    "Yesterdays",
    "ミント香る深蒸し緑茶",
    "Deep-Steamed Green Tea with Mint"
  ],
  "44788992": [
    "Triste",
    "ミントとベルガモット香るルイボスティー",
    "Rooibos Tea with Mint & Bergamot"
  ],
  "44457426": [
    "Vishnja",
    "果実を思わせる芳醇なブレンド烏龍茶",
    "Rich Oolong with Fruit-Like Notes"
  ],
  "59616980": [
    "Giant Steps",
    "コク深い3産地のブレンド紅茶",
    "Rich Black Tea Blend from Three Origins"
  ],
  "52979530": [
    "Green Heart",
    "カモミールとミントのハーブティー",
    "Herbal Tea with Chamomile & Mint"
  ],
  "44457202": [
    "Peace",
    "シナモンと花々が香るほうじ茶",
    "Hojicha with Cinnamon & Flowers"
  ],
  "52979642": [
    "Cleopatra’s Dream",
    "ローズとカルダモン香るスパイス紅茶",
    "Spiced Black Tea with Rose & Cardamom"
  ],
  "52982159": [
    "Tenderly",
    "ローズとローズマリー香る紅茶",
    "Black Tea with Rose & Rosemary"
  ],
  "110183372": [
    "Smoke Rings",
    "バニラとクローブ香る紅茶＆烏龍茶",
    "Black & Oolong Tea with Vanilla & Clove"
  ],
  "82692347": [
    "Night in Tunisia",
    "ココナッツとミント香る白茶",
    "White Tea with Coconut & Mint"
  ],
  "44793002": [
    "Tea for Two",
    "ジャスミンとカルダモン香る緑茶",
    "Green Tea with Jasmine & Cardamom"
  ],
  "82692368": [
    "Take Off",
    "カカオとココナッツ香るプーアル茶",
    "Pu-erh Tea with Cacao & Coconut"
  ],
  "40323593": [
    "In The Mood",
    "ネパールと中国のブレンド紅茶",
    "Nepalese & Chinese Black Tea Blend"
  ],
  "52979468": [
    "The Shadow of Your Smile",
    "ジンジャーとミント香る紅茶",
    "Black Tea with Ginger & Mint"
  ],
  "52979541": [
    "Skylark",
    "柑橘とカルダモン香るハーブティー",
    "Herbal Tea with Citrus & Cardamom"
  ],
  "44789442": [
    "Cloudy Morning",
    "ローズとヒース香るグリーンルイボスティー",
    "Green Rooibos with Rose & Heather"
  ],
  "44794217": [
    "Desperado",
    "ジンジャー香るブレンド紅茶",
    "Black Tea Blend with Ginger"
  ],
  "23677307": [
    "Garota de Ipanema",
    "カモミールとミント香る紅茶",
    "Black Tea with Chamomile & Mint"
  ],
  "52982144": [
    "Confirmation",
    "ローズマリーとミント香る紅茶",
    "Black Tea with Rosemary & Mint"
  ],
  "52979521": [
    "Day By Day",
    "ローズヒップとハイビスカスの甘酸っぱい緑茶",
    "Sweet-Tart Green Tea with Rosehip & Hibiscus"
  ],
  "79775304": [
    "Up Above My Head",
    "ゆずとベルガモット香る紅茶",
    "Black Tea with Yuzu & Bergamot"
  ],
  "52982134": [
    "The Quota",
    "ミントとクローブ香る紅茶",
    "Black Tea with Mint & Clove"
  ],
  "82692385": [
    "Fuego",
    "ジュニパーベリー香るかぶせ茶",
    "Shaded Green Tea with Juniper Berry"
  ],
  "79928745": [
    "Cherokee",
    "バニラとベルガモット香るアッサム紅茶",
    "Assam Black Tea with Vanilla & Bergamot"
  ],
  "40323927": [
    "Moon River",
    "マジョラムとジンジャー香るハーブティー",
    "Herbal Tea with Marjoram & Ginger"
  ],
  "52982107": [
    "So Long",
    "柑橘とカルダモン香る紅茶",
    "Black Tea with Citrus & Cardamom"
  ],
  "40323724": [
    "Cheek to Cheek",
    "カモミールとローズヒップのハーブティー",
    "Herbal Tea with Chamomile & Rosehip"
  ],
  "74851140": [
    "Polka Dots and Moonbeams",
    "ミントとカカオ香る紅茶",
    "Black Tea with Mint & Cacao"
  ],
  "74877111": [
    "All of Me",
    "黒豆とカモミールを重ねた和紅茶",
    "Japanese Black Tea with Black Soybean & Chamomile"
  ],
  "79776926": [
    "Speak Low",
    "杜仲葉とスパイスを重ねたほうじ茶",
    "Hojicha with Eucommia Leaf & Spices"
  ],
  "79776354": [
    "Bird Of Beauty",
    "カモミールと柑橘香るハーブティー",
    "Herbal Tea with Chamomile & Citrus"
  ],
  "79776769": [
    "Unforgettable",
    "カカオとスパイス香るほうじ茶",
    "Hojicha with Cacao & Spices"
  ],
  "24173054": [
    "Greensleeves",
    "ラベンダーとカモミール香るグリーンルイボスティー",
    "Green Rooibos with Lavender & Chamomile"
  ],
  "59616950": [
    "Lullaby Of Birdland",
    "オレンジとカカオ香るアッサム紅茶",
    "Assam Black Tea with Orange & Cacao"
  ],
  "44787818": [
    "Agua de Beber",
    "ジャスミンとローズが香る緑茶",
    "Green Tea with Jasmine & Rose"
  ],
  "74857203": [
    "Don’t Know Why",
    "ミントとスパイス香る釜炒り緑茶",
    "Pan-Fired Green Tea with Mint & Spices"
  ],
  "163140757": [
    "Nature Boy",
    "蓮花緑茶とゆずを重ねたブレンドティー",
    "Lotus Green Tea Blend with Yuzu"
  ],
  "82022835": [
    "Moanin’",
    "軽やかな味わいのセイロン紅茶",
    "Light Ceylon Black Tea"
  ],
  "82692373": [
    "Mosaic",
    "キャラウェイとミント香るプーアル茶",
    "Pu-erh Tea with Caraway & Mint"
  ],
  "82692335": [
    "Valse Hot",
    "アップルとハイビスカスを重ねた和紅茶",
    "Japanese Black Tea with Apple & Hibiscus"
  ],
  "82692337": [
    "Let’s Fall in Love",
    "パイナップルとミント香る鉄観音烏龍茶",
    "Tieguanyin Oolong with Pineapple & Mint"
  ],
  "82692426": [
    "Just Squeeze Me",
    "アップルとシナモン香るルイボスティー",
    "Rooibos Tea with Apple & Cinnamon"
  ],
  "82692360": [
    "Sleepless Night",
    "果実とスパイスを重ねた白茶",
    "White Tea with Fruit & Spices"
  ],
  "82766147": [
    "Round Midnight",
    "熊本和紅茶とネパール紅茶のブレンド",
    "Kumamoto & Nepalese Black Tea Blend"
  ],
  "82024035": [
    "Lush Life",
    "カカオとバニラ香るルイボスティー",
    "Rooibos Tea with Cacao & Vanilla"
  ],
  "79775619": [
    "Cyberspace Love",
    "ベルガモットとヒース香る緑茶",
    "Green Tea with Bergamot & Heather"
  ],
  "82692417": [
    "Charade",
    "バニラとベルガモット香るルイボスティー",
    "Rooibos Tea with Vanilla & Bergamot"
  ],
  "82692401": [
    "Honeysuckle Rose",
    "レモングラスとハイビスカスのハーブティー",
    "Herbal Tea with Lemongrass & Hibiscus"
  ],
  "82692381": [
    "Morning Star",
    "バニラ香るまろやかなかぶせ茶",
    "Mellow Shaded Green Tea with Vanilla"
  ],
  "82692438": [
    "Sway",
    "バナナとカカオ香るルイボスティー",
    "Rooibos Tea with Banana & Cacao"
  ],
  "125165637": [
    "Time After Time",
    "バニラ香る紅茶＆ほうじ茶",
    "Black Tea & Hojicha with Vanilla"
  ],
  "82085631": [
    "Poor Butterfly",
    "カモミールとゆず香るダージリン紅茶",
    "Darjeeling Black Tea with Chamomile & Yuzu"
  ],
  "82692408": [
    "Looking Up",
    "ローズと果実のフルーツティー",
    "Fruit Tea with Rose & Fruit"
  ],
  "82692412": [
    "My Way",
    "倉敷産オリーブと黒豆のハーブティー",
    "Herbal Tea with Kurashiki Olive & Black Soybean"
  ],
  "80836909": [
    "Alfie",
    "ジンジャーとハーブ香る熟成茶＆烏龍茶",
    "Aged Tea & Oolong with Ginger & Herbs"
  ],
  "96526725": [
    "紅茶クッキーとブレンドティー10杯分のセット【秋冬限定】",
    "",
    "Black Tea Cookies & Ten Tea Bags — Autumn/Winter Limited Edition"
  ],
  "92483405": [
    "TEA Cookie",
    "紅茶の香りを楽しむクッキー【入荷予定近日公開】",
    "Black Tea Cookies — Restock Date to Be Announced"
  ],
  "63521842": [
    "JAZZ&TEA専用缶",
    "ティーキャディー（茶葉保存缶）",
    "Signature Tea Caddy"
  ],
  "23355542": [
    "アテネゴールド",
    "ティーキャディー（茶葉保存缶）",
    "Athena Gold — Tea Caddy"
  ],
  "84719961": [
    "JAZZ&TEAショッパー",
    "ロゴ入り手提げ袋",
    "JAZZ & TEA Logo Shopping Bag"
  ],
  "85044403": [
    "ラッピングリボン",
    "ギフト包装用",
    "Gift Wrapping Ribbon"
  ],
  "131499491": [
    "JAZZ&TEA定期便",
    "会員限定ブレンドティー30杯分【毎月】",
    "Members-Only Monthly Tea Subscription — 30 Cups"
  ],
  "148713291": [
    "贈り物をお探しのお客様へ",
    "お茶のギフト・ラッピングのご案内",
    "Tea Gifts & Wrapping Guide"
  ]
};
  const SELECTOR = "#itemthumbs .item-box .item-meta .item-title";
  const MARK = "jtea-catalogue-title";
  const normalize = value => String(value || "").normalize("NFKC").replace(/\s+/g, "").replace(/[’‘]/g, "'").toLowerCase();
  const span = (className, value, lang) => {
    const el = document.createElement("span");
    el.className = "jtea-catalogue-" + className;
    el.textContent = value;
    if (lang) el.lang = lang;
    return el;
  };
  function productId(title) {
    const a = title.closest("a[href]");
    if (!a) return "";
    try {
      return new URL(a.href, location.href).pathname.match(/\/items\/(\d+)\/?$/)?.[1] || "";
    } catch (_) {
      return "";
    }
  }
  function format(title) {
    if (title.classList.contains(MARK) || title.children.length) return;
    const original = title.textContent.trim();
    if (!original) return;
    const id = productId(title);
    if (!id) return;
    const entry = FEATURES[id];
    const pieces = original.match(/^(.+?)\s*[｜|]\s*(.+)$/u);
    const head = pieces ? pieces[1].trim() : original;
    const tail = pieces ? pieces[2].trim() : "";
    const pair = head.match(/^(.+?)\s*[（(]([^）)]+)[）)]$/u);
    // A Japanese reading at the end is a kana/reading field; retain other parentheses.
    const reading = pair && /[ぁ-んァ-ヶ一-龯]/u.test(pair[2]) && /[A-Za-z]/.test(pair[1]);
    const name = reading ? pair[1].trim() : head;
    const kana = reading ? pair[2].trim() : "";
    // Do not insert an old translation if the product feature was subsequently changed.
    const n = normalize(original);
    const sameName = entry && normalize(name) === normalize(entry[0]);
    const sameFeature = entry && (tail
      ? normalize(tail) === normalize(entry[1])
      : (entry[1] ? n.includes(normalize(entry[0])) && n.includes(normalize(entry[1]))
                   : n === normalize(entry[0])));
    const english = sameFeature && (sameName || !tail) ? entry[2] : "";
    const nodes = [span("name", name, /[A-Za-z]/.test(name) && !/[ぁ-んァ-ヶ一-龯]/u.test(name) ? "en" : "ja")];
    if (kana) nodes.push(span("kana", kana, "ja"));
    if (tail) nodes.push(span("jp", tail, "ja"));
    if (english) nodes.push(span("en", english, "en"));
    title.classList.add(MARK);
    title.replaceChildren(...nodes);
  }
  function scan() {
    document.querySelectorAll(SELECTOR).forEach(format);
  }
  function init() {
    scan();
    const grid = document.querySelector("#itemthumbs");
    if (!grid) return;
    let pending = false;
    // BASE's VIEW MORE appends items asynchronously. New cards are formatted once.
    const observer = new MutationObserver(records => {
      if (pending || !records.some(record => Array.from(record.addedNodes).some(node =>
        node.nodeType === 1 && (node.matches(".item-title, .item-box, #itemthumbs") ||
          node.querySelector(".item-title"))))) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; scan(); });
    });
    observer.observe(grid.parentElement || grid, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();

/* ========================================
   JAZZ & TEA
   Bilingual Subcategory Navigation
======================================== */

(function () {

  function styleSubcategories() {

    document.querySelectorAll(
      'ul.ChildCategories > li.ChildCategory_child > a'
    ).forEach(function (link) {

      if (link.dataset.jteaSubcat === 'true') return;

      const text = link.textContent
        .replace(/\s+/g, ' ')
        .trim();

      if (!text) return;

      const index = text.search(
        /[\u3040-\u30ff\u3400-\u9fff々]/
      );

      let en = '';
      let jp = '';

      if (index === -1) {
        en = text;
      } else {
        en = text.slice(0, index).trim();
        jp = text.slice(index).trim();
      }

      link.textContent = '';
      link.setAttribute('aria-label', text);

      if (en) {
        const span = document.createElement('span');
        span.className = 'jtea-subcat-en';
        span.lang = 'en';
        span.textContent = en;
        link.appendChild(span);
      }

      if (jp) {
        const span = document.createElement('span');
        span.className = 'jtea-subcat-jp';
        span.lang = 'ja';
        span.textContent = jp;
        link.appendChild(span);
      }

      link.dataset.jteaSubcat = 'true';

    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded', styleSubcategories
    );
  } else {
    styleSubcategories();
  }

})();

(() => {
  const base = 'https://adwhitemiyazono-star.github.io/jtea-assets/';

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = base + 'polish.css?v=7';
  document.head.appendChild(css);

  const js = document.createElement('script');
  js.src = base + 'polish.js?v=7';
  document.head.appendChild(js);
})();

/* v44 — Mobile product detail layout only. Original listing.js retained verbatim. */
(() => {
  'use strict';
  const mq=window.matchMedia('(max-width: 767px)');
  if (!/\/items\/\d+\/?$/.test(location.pathname)) return;
  let moved=null, banner=null, layout=null, tail=null, style=null, observer=null, queued=false, inlineNote=null;
  const css=`@media(max-width:767px){
html body #item_page_wrap > .firstview.jt-v44-gallery{display:flex!important;flex-direction:column!important;align-items:stretch!important;min-width:0!important}
html body #item_page_wrap > .firstview.jt-v44-gallery > #item-photos,
html body #item_page_wrap > .firstview.jt-v44-gallery > #item-photos > .photoGallery.type01,
html body #item_page_wrap > .firstview.jt-v44-gallery > #item-body{display:contents!important}
html body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoStage{order:1!important;width:100%!important;min-width:0!important}
html body #item_page_wrap > .firstview.jt-v44-gallery #item-body > :not(.actionbox):not(.showbox){order:2!important;min-width:0!important}
html body #item_page_wrap > .firstview.jt-v44-gallery #item-body > :first-child:not(.actionbox):not(.showbox){margin-top:12px!important}
html body #item_page_wrap > .firstview.jt-v44-gallery #item-body > .actionbox{order:3!important;min-width:0!important}
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoThumbs{order:4!important;width:100%!important;min-width:0!important;margin:20px 0 20px!important}
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoThumbs ul{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important;align-items:start!important;margin:0!important;padding:0!important;list-style:none!important}
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoThumbs ul > li{float:none!important;width:auto!important;max-width:100%!important;min-width:0!important;margin:0!important;padding:0!important;box-sizing:border-box!important;grid-column:auto!important;height:auto!important;min-height:0!important;align-self:start!important}
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoThumbs ul > li > a{display:block!important;width:100%!important;height:auto!important;min-height:0!important;aspect-ratio:auto!important;overflow:hidden!important}
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoThumbs ul > li > a > img{display:block!important;width:100%!important;height:auto!important;max-height:none!important;min-height:0!important;aspect-ratio:auto!important;object-fit:contain!important}
html body #item_page_wrap > .firstview.jt-v44-gallery #item-body > .showbox{order:5!important;min-width:0!important}

html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoThumbs ul.jt-v45-packed{grid-auto-rows:1px!important;row-gap:0!important;column-gap:10px!important}
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-photos .photoGallery.type01 > .photoThumbs ul.jt-v45-packed > li{grid-column:var(--jt-v45-col)!important;grid-row:var(--jt-v45-row)!important}
/* v45 — Compact mobile gallery only; original image aspect ratio and photo order. */
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-body > .actionbox .jt-product-discovery{margin-bottom:0!important}
html.jtea-detail-refine.jtea-detail-finish body #item_page_wrap > .firstview.jt-v44-gallery #item-body > .showbox > #item_detail{margin-top:0!important}

html body #item_page_wrap #item-body > .showbox.jt-v44-tail{display:flex!important;flex-direction:column!important;align-items:stretch!important}
html body #item_page_wrap #item-body > .showbox.jt-v44-tail > #item_detail{order:1!important;min-width:0!important}
html body #item_page_wrap #item-body > .showbox.jt-v44-tail > #itemAttention{order:2!important;min-width:0!important}
html body #item_page_wrap #item-body .jt-v44-free{margin:8px 0 5px!important;font:400 12px/1.5 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;color:#6a583b!important;text-align:center!important;letter-spacing:.015em!important;display:block!important;padding:0!important}
html body #item_page_wrap #item-body .jt-v44-free small{display:block!important;font:400 10.5px/1.35 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;color:inherit!important;margin:1px 0 0!important}
html body #item_page_wrap #item-body #itemAttention.jt-v44-delivery{margin-top:20px!important;margin-bottom:14px!important;width:100%!important;box-sizing:border-box!important}
}`;
  const warningJP='※クリックポストは配送日時の指定ができないため、ご使用日が決まっている場合は余裕をもってご注文ください。';
  function restoreInline(){if(!inlineNote)return;for(const [node,value] of inlineNote.original){if(node.isConnected)node.nodeValue=value;}inlineNote.note.remove();inlineNote=null;}
  function findNote(detail){
    const native=detail.querySelector('.jv-shipping-note');if(native&&/クリックポスト|Click Post/i.test(native.textContent))return native;
    if(inlineNote){if(inlineNote.note.isConnected&&detail.contains(inlineNote.note))return inlineNote.note;restoreInline();}
    for(const pair of detail.querySelectorAll('.jtea-other-pair')){
      const jp=pair.querySelector(':scope > .jtea-product-jp');if(!jp)continue;
      const jn=[...jp.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trimEnd().endsWith(warningJP));if(!jn)continue;
      const en=pair.querySelector(':scope > .jtea-product-en');let enNode=null,enSuffix='';
      if(en){enNode=[...en.childNodes].find(n=>n.nodeType===3&&/Click Post does not (?:offer|allow|support) scheduled delivery/i.test(n.nodeValue));if(!enNode)continue;const idx=enNode.nodeValue.search(/Click Post does not (?:offer|allow|support) scheduled delivery/i);enSuffix=enNode.nodeValue.slice(idx).trim();}
      const note=document.createElement('div');note.className='jtea-other-pair jt-v44-inline-note';
      const ja=jp.cloneNode(false);ja.textContent=warningJP;note.append(ja);
      const original=[[jn,jn.nodeValue]];jn.nodeValue=jn.nodeValue.slice(0,jn.nodeValue.lastIndexOf(warningJP)).trimEnd();
      if(enNode){const ee=en.cloneNode(false);ee.textContent=enSuffix;note.append(ee);original.push([enNode,enNode.nodeValue]);enNode.nodeValue=enNode.nodeValue.slice(0,enNode.nodeValue.indexOf(enSuffix)).trimEnd();}
      pair.after(note);inlineNote={note,original};return note;
    }
    return null;
  }

  // Pack natural-height thumbnails without reordering or replacing any photo nodes.
  let packedList=null,packedItems=[],packedObserver=null,packedKey='';
  function clearPacked(){
    if(packedObserver){packedObserver.disconnect();packedObserver=null;}
    if(packedList)packedList.classList.remove('jt-v45-packed');
    for(const li of packedItems){li.style.removeProperty('--jt-v45-col');li.style.removeProperty('--jt-v45-row');}
    packedList=null;packedItems=[];packedKey='';
  }
  function packPhotos(photos){
    const ul=photos?.querySelector(':scope > .photoThumbs > ul');
    if(!ul||!layout||!mq.matches){clearPacked();return;}
    if(packedList!==ul){clearPacked();packedList=ul;if(typeof ResizeObserver==='function'){packedObserver=new ResizeObserver(()=>{if(mq.matches&&layout)packPhotos(photos);});packedObserver.observe(ul);}}
    const items=[...ul.querySelectorAll(':scope > li')];
    const imgs=items.map(li=>li.querySelector(':scope > a > img'));
    const width=ul.getBoundingClientRect().width;
    if(!width||!items.length||imgs.some(img=>!img||!img.naturalWidth||!img.naturalHeight))return;
    const key=width+'|'+imgs.map(img=>img.naturalWidth+'/'+img.naturalHeight+'|'+img.currentSrc).join('|');
    if(key===packedKey&&items.length===packedItems.length&&items.every((li,i)=>li===packedItems[i]))return;
    for(const li of packedItems){li.style.removeProperty('--jt-v45-col');li.style.removeProperty('--jt-v45-row');}
    packedItems=items;packedKey=key;
    const heights=[0,0],colWidth=(width-10)/2;
    for(let i=0;i<items.length;i++){
      const c=heights[0]<=heights[1]?0:1;
      const h=Math.max(1,Math.ceil(colWidth*imgs[i].naturalHeight/imgs[i].naturalWidth));
      items[i].style.setProperty('--jt-v45-col',String(c+1));
      items[i].style.setProperty('--jt-v45-row',(heights[c]+1)+' / span '+h);
      heights[c]+=h+10;
    }
    ul.classList.add('jt-v45-packed');
  }
  function restore(){
    clearPacked();
    if(layout)layout.classList.remove('jt-v44-gallery'); layout=null;
    if(tail)tail.classList.remove('jt-v44-tail'); tail=null;
    if(moved){const {el,anchor}=moved;if(anchor.parentNode){anchor.replaceWith(el)}el.classList.remove('jt-v44-delivery');moved=null;}
    restoreInline();
    if(banner){banner.remove();banner=null;}
    if(observer){observer.disconnect();observer=null;}
    if(style){style.remove();style=null;}
  }
  function apply(){
    if(!mq.matches){restore();return;}
    const wrap=document.querySelector('#item_page_wrap > .firstview');
    const body=wrap?.querySelector(':scope > #item-body');
    const photos=wrap?.querySelector(':scope > #item-photos > .photoGallery.type01');
    const action=body?.querySelector(':scope > .actionbox');
    const show=body?.querySelector(':scope > .showbox');
    const detail=show?.querySelector(':scope > #item_detail');
    if(!body||!action||!show||!detail)return;
    if(!style){style=document.createElement('style');style.id='jt-v44-mobile-detail';style.textContent=css;document.head.appendChild(style);}
    if(photos?.querySelector(':scope > .photoStage')&&photos.querySelector(':scope > .photoThumbs ul > li')&&wrap.children.length===2){wrap.classList.add('jt-v44-gallery');layout=wrap;packPhotos(photos);}
    if(moved&&!moved.el.isConnected&&moved.anchor.isConnected){const {el,anchor}=moved;anchor.replaceWith(el);el.classList.remove('jt-v44-delivery');moved=null;}
    const attention=body.querySelector('#itemAttention');
    if(attention&&!moved){
      const realFree=[...attention.querySelectorAll(':scope > .attention')].some(p=>/5[,，]?500/.test(p.textContent)&&/送料無料|shipping fees.*free|free.*shipping/i.test(p.textContent));
      const anchor=document.createComment('v44 delivery original position');attention.before(anchor);moved={el:attention,anchor};
      const note=findNote(detail);
      if(note)note.before(attention);else detail.after(attention);
      attention.classList.add('jt-v44-delivery');
      if(realFree&&!/\/items\/171006352\/?$/.test(location.pathname)){
        const p=document.createElement('p');p.className='jt-v44-free';p.textContent='5,500円以上のご購入で国内送料無料';const en=document.createElement('small');en.lang='en';en.textContent='Free domestic shipping on orders of ¥5,500 or more';p.append(en);
        const form=action.querySelector('form.x_purchaseForm');if(form){form.after(p);banner=p;}
      }
    }
    if(moved&&moved.el.isConnected){const note=findNote(detail);if(note){if(moved.el.nextElementSibling!==note)note.before(moved.el);if(tail){tail.classList.remove('jt-v44-tail');tail=null;}}else if(moved.el.parentElement===show){show.classList.add('jt-v44-tail');tail=show;}}
    if(!observer){observer=new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;apply();});}});observer.observe(body,{childList:true,subtree:true});}
  }
  const schedule=()=>requestAnimationFrame(apply);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule,{once:true});else{apply();document.addEventListener('DOMContentLoaded',schedule,{once:true});}
  window.addEventListener('load',schedule,{once:true});
  document.addEventListener('load',e=>{if(mq.matches&&layout&&e.target.matches?.('.photoThumbs img'))schedule();},true);
  if(mq.addEventListener)mq.addEventListener('change',schedule);else mq.addListener(schedule);
})();

(function(){'use strict';
 if(!/\/items\/\d+\/?$/.test(location.pathname))return;
 const style=document.createElement('style');style.id='jt-v46-detail-text-style';style.textContent="/* v46: detail title and price display only; native values and calculations unchanged. */\nhtml body #item_page_wrap #item-body .jtea-product-header{margin-bottom:4px!important}\nhtml body #item_page_wrap #item-body .jtea-product-header .jtea-product-catch{line-height:1.28!important}\nhtml body #item_page_wrap #item-body .jtea-product-header :is(.jtea-product-catch-en,.jtea-product-feature-en){font-size:12px!important;line-height:1.25!important;margin-top:0!important}\nhtml body #item_page_wrap #item-body .jtea-product-header .jtea-product-line{margin-block:8px!important}\nhtml body #item_page_wrap #item-body .jtea-product-header .jtea-product-name{line-height:1.16!important}\nhtml body #item_page_wrap #item-body .jtea-product-header .jtea-product-kana{line-height:1.3!important;margin:1px 0 6px!important}\nhtml body #item_page_wrap #item-body .jtea-product-header .jtea-product-feature{line-height:1.32!important}\nhtml body #item_page_wrap #item-body #price#price{margin-top:7px!important}\nhtml body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row,html body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-subtotal-value{font-family:var(--jd-numbers,\"JTEA Numbers\",Vollkorn,\"Noto Serif JP\",\"Yu Mincho\",serif)!important;font-size:28px!important;font-weight:400!important;letter-spacing:0!important;line-height:1.12!important;font-variant-numeric:lining-nums tabular-nums!important;font-kerning:normal!important;text-align:center!important;white-space:nowrap!important}\nhtml body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row,html body #item_page_wrap #item-body .jt-v33-subtotal.jt-v46-taxed .jt-v33-subtotal-value{display:flex!important;justify-content:center!important;align-items:center!important;gap:7px!important}\nhtml body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row>span.tax{display:inline-flex!important;flex-direction:column!important;justify-content:center!important;align-items:flex-start!important;font-size:0!important;line-height:0!important;letter-spacing:0!important;margin:0!important;padding:0!important;color:#6a583b!important;white-space:nowrap!important;flex:none!important}\nhtml body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row>span.tax::before,html body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row>span.tax::after,html body #item_page_wrap #item-body .jt-v33-subtotal.jt-v46-taxed .jt-v33-subtotal-value::after{font-family:Vollkorn,\"Noto Serif JP\",\"Hiragino Mincho ProN\",\"Yu Mincho\",serif!important;font-size:10px!important;font-weight:400!important;line-height:1.2!important;letter-spacing:0!important;color:#6a583b!important;text-align:left!important;display:block!important;margin:0!important;padding:0!important}\nhtml body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row>span.tax::before{content:\"税込\"!important}\nhtml body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row>span.tax::after{content:\"Tax included\"!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal.jt-v46-taxed .jt-v33-subtotal-value::after{content:\"税込\\A Tax included\"!important;white-space:pre!important;flex:none!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal{padding:8px 12px!important;margin:12px auto!important;line-height:1.3!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-selected{font-size:13px!important;line-height:1.3!important;margin:0!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-cost{font-size:12px!important;line-height:1.2!important;margin:0 0 4px!important;letter-spacing:0!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-subtotal-label{font-size:13px!important;line-height:1.25!important;margin:0!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-en{font-size:10px!important;line-height:1.2!important;margin:0!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-subtotal-value{margin:3px 0!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-subtotal-note{font-size:11px!important;line-height:1.25!important;margin:0!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v46-note-ja,html body #item_page_wrap #item-body .jt-v33-subtotal .jt-v46-note-en{font-size:0!important;line-height:0!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v46-note-ja::after{content:\"送料別（カートで最終金額をご確認ください）\";font-size:11px!important;line-height:1.25!important;display:block!important}\nhtml body #item_page_wrap #item-body .jt-v33-subtotal .jt-v46-note-en::after{content:\"Shipping calculated at checkout\";font-size:10px!important;line-height:1.2!important;display:block!important}\n@media(max-width:767px){html body #item_page_wrap #item-body #price p.jt-v46-price-row.jt-v46-price-row,html body #item_page_wrap #item-body .jt-v33-subtotal .jt-v33-subtotal-value{font-size:27px!important}html body #item_page_wrap #item-body .jtea-product-header :is(.jtea-product-catch-en,.jtea-product-feature-en){font-size:11.5px!important}}\n";document.head.append(style);
 function apply(){
  const root=document.querySelector('#item_page_wrap #item-body');if(!root)return;
  root.querySelectorAll('#price p').forEach(p=>{
   const tax=p.querySelector(':scope > span.tax');const raw=Array.from(p.childNodes).filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
   const ok=!!tax&&p.children.length===1&&/^税込$|^tax included$/i.test(tax.textContent.trim())&&/^[¥￥]\s*[0-9,]+$/.test(raw);
   p.classList.toggle('jt-v46-price-row',ok);
  });
  root.querySelectorAll('.jt-v33-subtotal').forEach(s=>{
   const ja=s.querySelector(':scope > .jt-v33-subtotal-note');const en=s.querySelector(':scope > .jt-v33-en:last-child');
   const ok=!!ja&&!!en&&ja.textContent.trim()==='税込・送料別（カートで最終金額をご確認ください）'&&en.textContent.trim()==='Tax included · Shipping calculated at checkout';
   s.classList.toggle('jt-v46-taxed',ok);if(ja)ja.classList.toggle('jt-v46-note-ja',ok);if(en)en.classList.toggle('jt-v46-note-en',ok);
  });
 }
 let queued=false;function schedule(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;apply()})}}
 function start(){apply();const root=document.querySelector('#item_page_wrap #item-body');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true,characterData:true});window.addEventListener('load',schedule,{once:true})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
