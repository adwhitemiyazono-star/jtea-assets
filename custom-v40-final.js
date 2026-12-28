/* v40 test: initial DOM-ready visual transforms; existing function content retained. */
/* ========================================
   JAZZ&TEA ONLINE SHOP
   Custom JavaScript
   ======================================== */


/* 01. Category Navigation */

function styleCategories() {
  document.querySelectorAll(
    '.category a,.appsItemCategoryTag_child>a'
  ).forEach(function(a) {
    if (a.classList.contains('bi')) return;

    const m = a.textContent.trim().match(
      /^([ -~]+?)\s+([^ -~].*)$/
    );

    if (!m) return;

    const s = document.createElement('span');
    s.textContent = m[2];
    a.textContent = m[1];
    a.append(s);
    a.classList.add('bi');
  });
}


/* 02. View More Button */

function styleViewMore() {
  const a = document.querySelector('#moreItems a');

  if (a && !a.querySelector('span')) {
    a.innerHTML = 'VIEW MORE<span>もっと見る</span>';
  }
}


/* 03. Initialization */

function initializeJtea() {
  styleCategories();
  styleViewMore();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    initializeJtea();
  });
} else {
  initializeJtea();
}
window.addEventListener('load', initializeJtea, {once:true});

/* 04. Bilingual Button Colors */

function styleNavColors() {
  document.querySelectorAll(
    '.staticNav.banner li a,.nav-content .imgbanner+li~li a'
  ).forEach(a => {
    if (a.querySelector('.jtea-jp')) return;

    const w = document.createTreeWalker(a, 4);
    const nodes = [];

    while (w.nextNode()) {
      nodes.push(w.currentNode);
    }

    nodes.forEach(n => {
      const m = n.textContent.match(
        /^([\s\S]*?)([ぁ-んァ-ヶ一-龯][\s\S]*)$/
      );

      if (!m) return;

      const s = document.createElement('span');
      s.className = 'jtea-jp';
      s.textContent = m[2];

      n.replaceWith(
        document.createTextNode(m[1]), s
      );
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    styleNavColors();
  });
} else {
  styleNavColors();
}
window.addEventListener('load', styleNavColors, {once:true});

/* 05. Salon Visual */

function styleSalonVisual() {
  const hero = document.querySelector('#homecatvisual .hero');
  if (!hero) return;

  const p = Array.from(hero.querySelectorAll('p')).find(
    p => p.textContent.includes('お茶を知る喜び')
  );

  if (p && !p.dataset.jtV40Salon) {
    p.dataset.jtV40Salon='1';
    p.innerHTML =
      'お茶を知る喜び、味わう楽しさ、そして新たな発見。<br>' +
      'JAZZ & TEAは、これからもお茶の可能性を探求し続けます。';
  }

  const a = hero.querySelector('a');

  if (a && !a.querySelector('.jtea-official-jp')) {
    a.innerHTML =
      'OFFICIAL WEBSITE<span class="jtea-official-jp">公式サイト</span>';
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    styleSalonVisual();
  });
} else {
  styleSalonVisual();
}
window.addEventListener('load', styleSalonVisual, {once:true});

/* 06. Add to Cart Button */

(function () {
  function styleCartButton() {
    document.querySelectorAll('button.purchaseButton__btn').forEach(a => {
      a.classList.toggle(
        'jtea-cart',
        a.textContent.trim() === 'カートに入れる'
      );
    });
  }

  function initCartButton() {
    styleCartButton();

    const target = document.querySelector('#item_page_wrap');

    if (target) {
      new MutationObserver(styleCartButton).observe(target, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCartButton);
  } else {
    initCartButton();
  }
})();

/* 07. Header - About JAZZ & TEA */

(function () {
  function updateHeaderAbout() {
    const link = document.querySelector('.headnav li.info > a');
    if (link) {
      link.textContent = 'About JAZZ & TEA';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateHeaderAbout);
  } else {
    updateHeaderAbout();
  }
})();

/* 08. Collections Design */

(function(){

  function styleCollections(){

    const c = document.querySelector('#collections');
    if(!c) return;

    /* Section Heading */

    const h = c.querySelector('h2');

    if(h && !h.dataset.jteaStyled){
      h.innerHTML =
        'EXPLORE JAZZ &amp; TEA<span>多彩なお茶の世界へ</span>';
      h.dataset.jteaStyled = 'true';
    }

    /* Category Labels */

    c.querySelectorAll('.catcard .card-title > a > span')
      .forEach(function(s){

        if(s.classList.contains('jtea-cat-label')) return;

        const text = s.textContent.trim();
        const m = text.match(/^(.+?)\s*([ぁ-んァ-ヶ一-龯].*|AVPA.*)$/s);

        if(!m) return;

        const en = document.createElement('span');
        const jp = document.createElement('span');

        en.className = 'jtea-cat-en';
        jp.className = 'jtea-cat-jp';

        en.textContent = m[1].trim();
        jp.textContent = m[2].trim();

        s.classList.add('jtea-cat-label');
        s.replaceChildren(en,jp);

        /* Lens Flare */

        const a = s.parentElement;

        if(!a.querySelector('.jtea-glow')){
          const glow = document.createElement('div');
          glow.className = 'jtea-glow';
          glow.setAttribute('aria-hidden','true');
          a.insertBefore(glow,s);
        }

      });

    /* Antique Gold Divider */

    const items = document.querySelector('#itemthumbs');

    if(items && !document.querySelector('#jtea-divider')){

      const e = document.createElement('div');

      e.id = 'jtea-divider';
      e.setAttribute('aria-hidden','true');

      e.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 600 16">
          <g fill="#c5b58f">
            <path d="M0 8 L282 7.25 L282 8.75 Z"/>
            <path d="M600 8 L318 7.25 L318 8.75 Z"/>
            <path d="M300 4 L304 8 L300 12 L296 8 Z"/>
            <circle cx="288" cy="8" r="1"/>
            <circle cx="312" cy="8" r="1"/>
          </g>
        </svg>`;

      items.before(e);

    }

  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded',styleCollections);
  }else{
    styleCollections();
  }

  window.addEventListener('load',styleCollections,{once:true});

})();

/* ========================================
   JAZZ & TEA — BRAND INTRODUCTION
======================================== */

;(() => {

  function styleBrandIntro() {

    const section = [...document.querySelectorAll('.topIntro.imgLeft')]
      .find(e => e.textContent.includes('世界のお茶に魅了され'));

    if (!section || section.classList.contains('jtea-intro')) return;

    const body = section.querySelector('.topIntroBody');
    if (!body) return;

    const heading = body.querySelector('h2');

    const paragraph = [...body.querySelectorAll('p')]
      .find(e => e.textContent.includes('世界のお茶に魅了され'));

    const button = [...body.querySelectorAll('a')]
      .find(e => e.textContent.includes('について'));

    if (!heading || !paragraph) return;

    /* BRAND MESSAGE */

    heading.innerHTML = `
      <span class="jtea-intro-sub">
        お茶の新たな、可能性を求めて。
      </span>
    `;

    /* BRAND DESCRIPTION */

    paragraph.innerHTML = `
      <span class="jtea-intro-par">世界のお茶に魅了され、その歴史や文化、香りと味わいを探求する、<br>倉敷発のティーブランド「JAZZ &amp; TEA」。</span>

      <span class="jtea-intro-par">深い知識と繊細なブレンド技術、独自の感性から生まれる、<br>100を超えるオリジナルブレンドティー。</span>

      <span class="jtea-intro-par">多様なお茶文化への敬意を胸に、伝統と創造が響き合う、<br>新しいお茶の世界をお届けします。</span>

      <span class="jtea-intro-brand">
        <span class="jtea-intro-shoulder">
          THE ART OF TEA COMPOSITION
        </span>
        <img
          src="https://adwhitemiyazono-star.github.io/jtea-assets/logo.svg"
          alt="JAZZ &amp; TEA">
      </span>

      <span class="jtea-intro-awards">
        <span class="jtea-awards-title">
          INTERNATIONAL AWARDS
        </span>

        <span class="jtea-award-name">
          London Design Awards 2026
        </span>

        <span class="jtea-award-rank">
          銀賞 — SILVER AWARD
        </span>

        <span class="jtea-award-name">
          AVPA PARIS 2025
        </span>

        <span class="jtea-award-rank">
          銅賞 — BRONZE AWARD
        </span>
      </span>
    `;

    /* ORNAMENTAL DIVIDERS */

    const awards = paragraph.querySelector('.jtea-intro-awards');

    const line = document.createElement('span');

    line.className = 'jtea-intro-divider';
    line.setAttribute('aria-hidden', 'true');

    line.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg"
           viewBox="0 0 600 16">
        <g fill="#b4a174">
          <path d="M0 8 L282 7.25 L282 8.75 Z"/>
          <path d="M600 8 L318 7.25 L318 8.75 Z"/>
          <path d="M300 4 L304 8 L300 12 L296 8 Z"/>
          <circle cx="288" cy="8" r="1"/>
          <circle cx="312" cy="8" r="1"/>
        </g>
      </svg>
    `;

    awards.before(line);

    const bottom = line.cloneNode(true);
    bottom.classList.add('jtea-intro-divider-bottom');

    awards.after(bottom);

    /* HIDE ABOUT BUTTON */

    if (button) {
      button.classList.add('jtea-intro-button');
    }

    section.classList.add('jtea-intro');

  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', styleBrandIntro);
  } else {
    styleBrandIntro();
  }

  window.addEventListener('load',styleBrandIntro,{once:true});

})();

/* Mobile Brand Introduction Layout */

(function(){

  function initMobileIntro(){

    const body=document.querySelector(
      '.topIntro.imgLeft .topIntroBody'
    );

    if(!body||body.dataset.jtV40MobileIntro)return;

    const logo=body.querySelector('.jtea-intro-brand');
    const sub=body.querySelector('.jtea-intro-sub');

    if(!logo||!sub)return;
    body.dataset.jtV40MobileIntro="1";

    const marker=document.createComment('jtea-logo-position');
    logo.before(marker);

    const mobile=window.matchMedia('(max-width:767px)');

    function updateLayout(){

      if(mobile.matches){
        sub.before(logo);
      }else{
        marker.after(logo);
      }

    }

    body.querySelectorAll('.jtea-intro-par').forEach(e=>{
      e.innerHTML=e.innerHTML.replace(
        /JAZZ\s*(?:&amp;|&)\s*TEA/g,
        'JAZZ&nbsp;&amp;&nbsp;TEA'
      );
    });

    updateLayout();
    mobile.addEventListener('change',updateLayout);

  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',()=>{
      initMobileIntro();
    });
  }else{
    initMobileIntro();
  }
  window.addEventListener('load',initMobileIntro,{once:true});

})();

/* JAZZ & TEA — Top Visual English */
(function () {
  function initHomeBilingual() {
    if ((location.hostname === "admin.thebase.com" ? location.pathname.replace(/^\/shop_preview\/[^/]+(?=\/|$)/, "") || "/" : location.pathname) !== "/") return;

    const translations = {
      "音楽を、味覚に翻訳する。": [
        "Music, Translated into Taste.",
        "A cup of tea inspired by a jazz tune."
      ],
      "100を超える、味わいの旋律。": [
        "Over 100 Melodies of Flavour.",
        "Fine ingredients, the delicate art of blending."
      ],
      "お茶の世界を、もっと自由に。": [
        "Tea Without Boundaries.",
        "Find your own cup, by aroma, colour or mood."
      ]
    };

    document.querySelectorAll(
      "#pagetopAnchor .flexslider .slides .hero"
    ).forEach(function (hero) {
      if (hero.classList.contains("jtea-home-bilingual")) return;

      const title = hero.querySelector("h2");
      const lead = hero.querySelector(".lead");

      if (!title || !lead) return;

      const en = translations[title.textContent.trim()];
      if (!en) return;

      function addEnglish(parent, text, className) {
        const span = document.createElement("span");
        span.className = className;
        span.lang = "en";
        span.textContent = text;
        parent.appendChild(span);
      }

      addEnglish(title, en[0], "jtea-home-title-en");
      addEnglish(lead, en[1], "jtea-home-lead-en");

      hero.classList.add("jtea-home-bilingual");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHomeBilingual);
  } else {
    initHomeBilingual();
  }
})();

/* JAZZ & TEA — Brand Introduction English */

(function () {
    function initIntroEnglish() {
        if ((location.hostname === "admin.thebase.com" ? location.pathname.replace(/^\/shop_preview\/[^/]+(?=\/|$)/, "") || "/" : location.pathname) !== "/") return;

        const intro = document.querySelector(".jtea-intro");
        if (!intro || intro.querySelector(".jtea-intro-heading-en")) return;

        const heading = intro.querySelector(".topIntroBody h2");
        const paragraphs = intro.querySelectorAll(".jtea-intro-par");

        if (!heading || !paragraphs.length) return;

        const headingEn = document.createElement("span");
        headingEn.className = "jtea-intro-heading-en";
        headingEn.lang = "en";
        headingEn.textContent = "Exploring New Possibilities in Tea.";
        heading.appendChild(headingEn);

        const bodyEn = document.createElement("span");
        bodyEn.className = "jtea-intro-body-en";
        bodyEn.lang = "en";
        bodyEn.textContent = "Born in Kurashiki, Japan, JAZZ & TEA explores the rich history, cultures, aromas and flavours of teas from around the world. Our collection of over 100 original blends is shaped by deep knowledge, delicate blending techniques and a distinctive sensibility. With respect for diverse tea cultures, we invite you into a new world of tea where tradition and creativity meet.";

        paragraphs[paragraphs.length - 1].appendChild(bodyEn);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initIntroEnglish);
    } else {
        initIntroEnglish();
    }
})();

/* =========================================
   JAZZ & TEA CONTACT / SEARCH
========================================= */

(function () {

    function updateJteaNavigation() {

        /* CONTACT 日英併記 */

        document.querySelectorAll(
            '.staticNav.banner li.contact > a,' +
            '.mobileNav a[href*="/inquiry/"],' +
            '.hc-offcanvas-nav .nav-content a[href*="/inquiry/"],' +
            '.mobileNav a[href*="/shop_preview/"][href$="/inquiry"],' +
            '.hc-offcanvas-nav .nav-content a[href*="/shop_preview/"][href$="/inquiry"]'
        ).forEach(function (a) {

            // BASE preview uses its own native contact URL and appends Contact last.
            // Match the production order without replacing the native destination.
            if (location.hostname === 'admin.thebase.com' && a.href.includes('/shop_preview/')) {
                var contactItem = a.closest('li');
                var noteItem = contactItem?.parentElement?.querySelector('a[href*="note.com/jazzandtea/"]')?.closest('li');
                if (noteItem && contactItem.parentElement === noteItem.parentElement &&
                    contactItem.nextElementSibling !== noteItem) {
                    noteItem.before(contactItem);
                }
            }

            var isPC = !!a.closest('.staticNav.banner');

            var jpText = 'お問い合わせ';

            var currentEn = a.querySelector('.jtea-contact-en');
            var currentJp = a.querySelector('.jtea-contact-jp');

            if (
                currentEn &&
                currentJp &&
                currentEn.textContent === 'CONTACT' &&
                currentJp.textContent === jpText
            ) {
                return;
            }

            var en = document.createElement('span');
            en.className = 'jtea-contact-en';
            en.textContent = 'CONTACT';

            var jp = document.createElement('span');
            jp.className = 'jtea-contact-jp jtea-jp';
            jp.textContent = jpText;

            a.replaceChildren(en, jp);

        });


        /* 検索バー */

        document.querySelectorAll(
            '#searchform input[type="search"],' +
            '#search2 input[type="search"],' +
            '.searchformobile input[type="search"]'
        ).forEach(function (input) {

            input.placeholder = 'お茶を探す / Search';

            var form = input.closest('form');

            if (!form || form.querySelector(
                'button[type="submit"], input[type="submit"]'
            )) {
                return;
            }

            var button = document.createElement('button');

            button.type = 'submit';
            button.className = 'jtea-search-submit';
            button.setAttribute('aria-label', '検索 / Search');

            button.innerHTML =
                '<span class="material-icons" aria-hidden="true">' +
                'search</span>';

            form.appendChild(button);

        });


        /* お問い合わせページの見出し */

        var heading = document.querySelector(
            '#contact .inquirySection > h1'
        );

        if (
            heading &&
            /^(contact|お問い合わせ)$/i.test(
                heading.textContent.trim()
            )
        ) {
            heading.textContent = 'Contact　お問い合わせ';
        }

    }


    function init() {

        updateJteaNavigation();

        var scheduled = false;

        var observer = new MutationObserver(function () {

            if (scheduled) return;

            scheduled = true;

            requestAnimationFrame(function () {
                scheduled = false;
                updateJteaNavigation();
            });

        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

/* 下層ページ：既存のタイトル帯だけを日英2段に */
(() => {
  function apply() {
    const selectors = [
      '#category-header > .category-title',
      '.mainArea-inner > .pagetitle > h2',
      '#contact .inquirySection > h1',
      '.static_wrap:is(#law, #privacy) > div > h2'
    ].join(', ');
    for (const heading of document.querySelectorAll(selectors)) {
      if (heading.classList.contains('jt-band-heading') || heading.children.length) continue;
      const original = heading.textContent.replace(/\s+/g, ' ').trim();
      if (!original) continue;
      const mixed = original.match(/^([A-Za-z][^\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]*?)\s+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])(.+)$/u);
      let [en, title] = mixed ? [mixed[1], mixed[2]] : ['', original];
      if (heading.matches('#contact .inquirySection > h1') && /^contact(?: us)?$/i.test(original)) {
        [en, title] = ['CONTACT', 'お問い合わせ'];
      } else if (heading.matches('.seatchresult-title')) {
        [en, title] = ['SEARCH RESULTS', original];
      } else if (/^プライバシーポリシー$/.test(original)) {
        en = 'PRIVACY POLICY';
      } else if (/^特定商取引法に基づく表記$/.test(original)) {
        en = 'LEGAL NOTICE';
      } else if (heading.matches('.category-title') && !en && !/^[A-Z]/i.test(original)) {
        en = 'COLLECTION';
      }

      const span = (className, value, lang) => {
        const node = document.createElement('span');
        node.className = className;
        node.textContent = value;
        node.lang = lang;
        return node;
      };
      const band = heading.closest('#category-header, .pagetitle') || heading;
      band.classList.add('jt-page-band');
      if (band === heading && !heading.closest('#contact')) band.classList.add('jt-band-single');
      heading.classList.add('jt-band-heading');
      const main = span('jt-band-main', title, /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(title) ? 'ja' : 'en');
      if (en) heading.replaceChildren(span('jt-band-eyebrow', en, 'en'), ' ', main);
      else heading.replaceChildren(main);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, {once: true});
  else apply();
})();

/* ショップ内検索：見出し下のPC検索欄＋案内文の統一 */
(() => {
  const text = 'お茶・曲名で検索';
  const selector = ':is(#searchform, #search2, .searchformobile, .jt-side-search) input[name="q"]';
  function label(input) {
    if (input.placeholder !== text) input.placeholder = text;
    if (!input.hasAttribute('aria-label')) input.setAttribute('aria-label', text);
  }
  function scan(node) {
    if (node.matches?.(selector)) label(node);
    node.querySelectorAll?.(selector).forEach(label);
  }
  function init() {
    const logo = document.querySelector('.sideArea .sideArea-inner > #shoplogo');
    const native = document.querySelector('#searchform, #search2');
    if (logo && native && !document.querySelector('.jt-side-search')) {
      const form = document.createElement('form');
      form.className = 'jt-side-search';
      form.action = native.action;
      form.method = 'get';
      form.setAttribute('role', 'search');
      form.setAttribute('aria-label', '商品検索');
      const input = document.createElement('input');
      input.type = 'search';
      input.name = 'q';
      input.required = true;
      label(input);
      const button = document.createElement('button');
      button.type = 'submit';
      button.setAttribute('aria-label', '検索');
      button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4.5 4.5" stroke-linecap="round"/></svg>';
      form.append(input, button);
      logo.after(form);
    }
    scan(document);
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'attributes') {
          if (record.target.matches(selector)) label(record.target);
        } else {
          record.addedNodes.forEach(scan);
        }
      }
    }).observe(document.body, {
      subtree: true, childList: true, attributes: true, attributeFilter: ['placeholder']
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true});
  else init();
})();

/* JAZZ & TEA — shop refinements: published category routes and search aliases */
(() => {
  "use strict";
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const catalogue = "/categories/6778139";
  const subscription = "/categories/6778143";
  const label = "お茶・曲名で検索";
  const shopOrigin = "https://www.jtea.shop";
  // Generated from public catalogue titles. All entries preserve the canonical indexed name.
  const aliases = {
  "アグアヂベベール": "アグア・ヂ・ベベール",
  "アップアバブマイヘッド": "アップ・アバブ・マイ・ヘッド",
  "インザムード": "イン・ザ・ムード",
  "オールドフォークス": "オールド・フォークス",
  "クールストラッティン": "クール・ストラッティン",
  "ザクォータ": "ザ・クォータ",
  "ザグッドライフ": "ザ・グッドライフ",
  "ジャイアントステップス": "ジャイアント・ステップス",
  "ジャストスクイーズミー": "ジャスト・スクイーズ・ミー",
  "スピークロウ": "スピーク・ロウ",
  "スモークリングス": "スモーク・リングス",
  "スリープレスナイト": "スリープレス・ナイト",
  "スワンダフル": "ス・ワンダフル",
  "セシボン": "セ・シ・ボン",
  "ソーホワット": "ソー・ホワット",
  "ソーロング": "ソー・ロング",
  "チークトゥチーク": "チーク・トゥ・チーク",
  "ティーフォートゥー": "ティー・フォー・トゥー",
  "トゥルーブルー": "トゥルー・ブルー",
  "ドルフィンダンス": "ドルフィン・ダンス",
  "ドントノーホワイ": "ドント・ノー・ホワイ",
  "ノームーンアットオール": "ノームーン・アットオール",
  "バイマイセルフ": "バイ・マイセルフ",
  "バードオブビューティー": "バード・オブ・ビューティー",
  "フィーリンググッド": "フィーリング・グッド",
  "フライミートゥザムーン": "フライ・ミー・トゥ・ザ・ムーン",
  "ブルートレイン": "ブルー・トレイン",
  "プアバタフライ": "プア・バタフライ",
  "ポルカドッツアンドムーンビームス": "ポルカ・ドッツ・アンド・ムーンビームス",
  "マイファニーバレンタイン": "マイファニー・バレンタイン",
  "マイフェイバリットシングス": "マイ・フェイバリット・シングス",
  "ラウンドミッドナイト": "ラウンド・ミッドナイト",
  "ラヴァーズコンチェルト": "ラヴァーズ・コンチェルト",
  "ルッキングアップ": "ルッキング・アップ",
  "レッツフォールインラブ": "レッツ・フォール・イン・ラブ",
  "ロータスブロッサム": "ロータス・ブロッサム",
  "ワルツフォーデビー": "ワルツ・フォー・デビー",
  "ヴァルスホット": "ヴァルス・ホット"
};
  const normalize = value => value.normalize("NFKC").replace(/[ぁ-ゖ]/gu,
    c => String.fromCharCode(c.charCodeAt(0) + 0x60)).replace(/[\s・･·'’‘\u002d\u2010-\u2014]/gu, "").toLowerCase();
  const searchProducts = [["127152550","C’est si Bon","セ・シ・ボン"],["96282195","Joy To The World","ジョイトゥザワールド"],["59617004","Someday My Prince Will Come","いつか王子様が"],["89485056","Velvet Moon","ベルベットムーン"],["74856155","La Vie en Rose","ラヴィアンローズ"],["74877726","The Good Life","ザ・グッドライフ"],["82766124","Pretend","プリテンド"],["40323525","A Lover’s Concerto","ラヴァーズ・コンチェルト"],["21932874","’S Wonderful","ス・ワンダフル"],["23677313","Misty","ミスティ"],["52982172","Satin Doll","サテンドール"],["52979634","My Favorite Things","マイ・フェイバリット・シングス"],["52982366","No Moon at All","ノームーン・アットオール"],["44788230","So What","ソー・ホワット"],["52979509","Autumn Leaves","枯葉"],["82692342","Nica’s Dream","ニカの夢"],["44788494","By Myself","バイ・マイセルフ"],["44794786","Nebulosa","ネブロサ"],["75521798","Impressions","インプレッションズ"],["82692287","Black Orpheus","黒いオルフェ"],["52982182","Stella by Starlight","星影のステラ"],["40324011","My Funny Valentine","マイファニー・バレンタイン"],["24173007","Over the Rainbow","オーバーザレインボー"],["75521748","Blue Giant","ブルージャイアント"],["52979590","Sunrise","サンライズ"],["74878130","Old Folks","オールド・フォークス"],["24172856","Fly Me to the Moon","フライ・ミー・トゥ・ザ・ムーン"],["74876705","Blue Moon","ブルームーン"],["40274439","Take Five","テイクファイブ"],["59618996","Mona Lisa","モナリザ"],["82692283","Cool Struttin’","クール・ストラッティン"],["59618071","Tennessee Waltz","テネシーワルツ"],["52979260","Feeling Good","フィーリング・グッド"],["44794077","Night and Day","ナイトアンドデイ"],["115593287","Golden Era","ゴールデンエラ"],["115593148","Night Out","ナイトアウト"],["115592962","Soft Mood","ソフトムード"],["72317568","お茶の定期便",""],["72317795","お茶の定期便",""],["71014626","Tea Tasting",""],["106199738","Tea Tasting",""],["106200913","Tea Tasting",""],["127506287","Tea Tasting",""],["169911807","Tea Tasting",""],["169911853","Tea Tasting",""],["42211724","ティーバッグ5種類",""],["33053512","ティーバッグ10種類",""],["33053369","ティーバッグ2種類",""],["164034019","20種類のティーコレクション",""],["84806708","ブック型ギフトボックス",""],["84719997","ブック型ギフトボックス",""],["89473791","100種類のブレンドティー飲み比べ",""],["79776077","Namaskaram","ナマスカラム"],["114262076","Breezin’","ブリージン"],["74877433","Stardust","スターダスト"],["74855104","Lotus Blossom","ロータス・ブロッサム"],["59618953","What A Wonderful World","この素晴らしき世界"],["82692352","Caravan","キャラバン"],["52982196","Dolphin Dance","ドルフィン・ダンス"],["40323964","Blue Train","ブルー・トレイン"],["59617030","Moonlight Serenade","ムーンライトセレナーデ"],["59619007","Lady Bird","レディバード"],["59619044","Waltz for Debby","ワルツ・フォー・デビー"],["59618968","As Time Goes By","時のたつまま"],["59618983","Que Sera, Sera","ケセラセラ"],["44795718","If I’m Lucky","イフアイムラッキー"],["24172715","Smile","スマイル"],["24172792","Good Morning","グッドモーニング"],["82692388","True Blue","トゥルー・ブルー"],["59618976","Yesterdays","イエスタデイズ"],["44788992","Triste","トリスチ"],["44457426","Vishnja","ヴィシュニャ"],["59616980","Giant Steps","ジャイアント・ステップス"],["52979530","Green Heart","グリーンハート"],["44457202","Peace","ピース"],["52979642","Cleopatra’s Dream","クレオパトラの夢"],["52982159","Tenderly","テンダリー"],["110183372","Smoke Rings","スモーク・リングス"],["82692347","Night in Tunisia","チュニジアの夜"],["44793002","Tea for Two","ティー・フォー・トゥー"],["82692368","Take Off","テイクオフ"],["40323593","In The Mood","イン・ザ・ムード"],["52979468","The Shadow of Your Smile","イソシギ"],["52979541","Skylark","スカイラーク"],["44789442","Cloudy Morning","クラウディモーニング"],["44794217","Desperado","デスペラード"],["23677307","Garota de Ipanema","イパネマの娘"],["52982144","Confirmation","コンファメーション"],["52979521","Day By Day","デイバイデイ"],["79775304","Up Above My Head","アップ・アバブ・マイ・ヘッド"],["52982134","The Quota","ザ・クォータ"],["82692385","Fuego","フュエゴ"],["79928745","Cherokee","チェロキー"],["40323927","Moon River","ムーンリバー"],["52982107","So Long","ソー・ロング"],["40323724","Cheek to Cheek","チーク・トゥ・チーク"],["74851140","Polka Dots and Moonbeams","ポルカ・ドッツ・アンド・ムーンビームス"],["74877111","All of Me","オールオブミー"],["79776926","Speak Low","スピーク・ロウ"],["79776354","Bird Of Beauty","バード・オブ・ビューティー"],["79776769","Unforgettable","アンフォゲッタブル"],["24173054","Greensleeves","グリーンスリーブス"],["59616950","Lullaby Of Birdland","バードランドの子守唄"],["44787818","Agua de Beber","アグア・ヂ・ベベール"],["74857203","Don’t Know Why","ドント・ノー・ホワイ"],["163140757","Nature Boy","ネイチャーボーイ"],["82022835","Moanin’","モーニン"],["82692373","Mosaic","モザイク"],["82692335","Valse Hot","ヴァルス・ホット"],["82692337","Let’s Fall in Love","レッツ・フォール・イン・ラブ"],["82692426","Just Squeeze Me","ジャスト・スクイーズ・ミー"],["82692360","Sleepless Night","スリープレス・ナイト"],["82766147","Round Midnight","ラウンド・ミッドナイト"],["82024035","Lush Life","ラッシュライフ"],["79775619","Cyberspace Love","サイバースペースラブ"],["82692417","Charade","シャレード"],["82692401","Honeysuckle Rose","ハニーサックルローズ"],["82692381","Morning Star","モーニングスター"],["82692438","Sway","スウェイ"],["125165637","Time After Time","タイムアフタータイム"],["82085631","Poor Butterfly","プア・バタフライ"],["82692408","Looking Up","ルッキング・アップ"],["82692412","My Way","マイウェイ"],["80836909","Alfie","アルフィー"],["96526725","紅茶クッキーとブレンドティー10杯分のセット【秋冬限定】",""],["92483405","TEA Cookie","ティークッキー"],["63521842","JAZZ&TEA専用缶",""],["23355542","アテネゴールド",""],["84719961","JAZZ&TEAショッパー",""],["85044403","ラッピングリボン",""],["131499491","JAZZ&TEA定期便",""],["148713291","贈り物をお探しのお客様へ",""]];
  const readings = new Map();
  for (const [, name, kana] of searchProducts) {
    const reading = kana || name;
    if (!/^[ァ-ヿー\s]+$/u.test(reading.normalize("NFKC"))) continue;
    const key = normalize(reading);
    if (!key) continue;
    if (!readings.has(key)) readings.set(key, new Set());
    readings.get(key).add(reading);
  }
  function corrected(value) {
    const raw = value.trim();
    if (raw.length > 100) return "";
    const key = normalize(raw);
    const options = readings.get(key);
    // Never pick one of multiple official readings without asking.
    const match = options?.size === 1 ? options.values().next().value
      : !options && Object.prototype.hasOwnProperty.call(aliases, key) ? aliases[key] : "";
    return match && match !== raw ? match : "";
  }
  function wordsApart(a, b) {
    // Insertion, deletion, replacement and one adjacent letter swap.
    const rows = Array.from({length:a.length + 1}, (_,i) => [i]);
    for (let j = 1; j <= b.length; j++) rows[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        rows[i][j] = Math.min(rows[i-1][j] + 1, rows[i][j-1] + 1,
          rows[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) {
          rows[i][j] = Math.min(rows[i][j], rows[i-2][j-2] + 1);
        }
      }
    }
    return rows[a.length][b.length];
  }
  function similarProducts(query) {
    const key = normalize(query);
    if (key.length < 2 || key.length > 48 || !/[\p{L}]/u.test(key)) return [];
    const tokens = query.normalize("NFKC").trim().split(/\s+/u).map(normalize).filter(Boolean);
    const multi = tokens.length > 1 && tokens.every(token => token.length >= 2);
    const edits = key.length >= 10 ? 2 : key.length >= 4 ? 1 : 0;
    const ranked = [];
    for (const [id, name, kana] of searchProducts) {
      const names = [name, kana].filter(Boolean).map(normalize).filter(term => term.length <= 60);
      let best = multi && tokens.every(token => names.some(term => term.includes(token))) ? 1.2 : Infinity;
      for (const term of names) {
        if (term === key) best = 0;
        else if (term.startsWith(key)) best = Math.min(best, 0.6 + (term.length - key.length) * 0.035);
        else if (key.length >= 5 && term.includes(key)) best = Math.min(best, 1.4 + (term.length - key.length) * 0.035);
        else if (edits > 0 && Math.abs(term.length - key.length) <= edits) {
          const distance = wordsApart(key, term);
          if (distance <= edits) best = Math.min(best, 2 + distance + Math.abs(term.length - key.length) * 0.12);
        }
      }
      if (Number.isFinite(best)) ranked.push({id,name,kana,score:best});
    }
    return ranked.sort((a,b) => a.score - b.score || a.name.localeCompare(b.name,"ja")).slice(0,3);
  }
  function showSimilar(query, noItems, before) {
    const results = similarProducts(query);
    if (!results.length || noItems.querySelector(".jt-search-suggestions")) return;
    const section = document.createElement("section");
    section.className = "jt-search-suggestions";
    section.setAttribute("aria-labelledby","jt-search-suggestions-title");
    const title = document.createElement("h3");
    title.id = "jt-search-suggestions-title";
    title.textContent = "もしかして、こちらのお茶ですか？";
    const eyebrow = document.createElement("span");
    eyebrow.className = "jt-suggest-eyebrow";
    eyebrow.lang = "en";
    eyebrow.textContent = "SUGGESTED TEAS";
    eyebrow.setAttribute("aria-hidden", "true");
    title.prepend(eyebrow);
    const list = document.createElement("ul");
    for (const {id,name,kana} of results) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = new URL("/items/" + id, shopOrigin).href;
      const product = document.createElement("span");
      product.className = "jt-suggest-name";
      product.textContent = name;
      link.append(product);
      if (kana) {
        const reading = document.createElement("small");
        reading.lang = "ja";
        reading.textContent = kana;
        link.append(" ", reading);
      }
      li.append(link); list.append(li);
    }
    section.append(title,list);
    if (before?.parentElement === noItems) noItems.insertBefore(section,before);
    else (noItems.querySelector(".noItemsMessage") || noItems.firstElementChild)?.after(section);
  }
  function styleSearchRecovery() {
    const style = document.createElement("style");
    style.textContent = "html body #pagetopAnchor .jt-search-empty .jt-search-suggestions {\n  box-sizing: border-box; width: 100%; max-width: none; margin: 18px 0 24px; padding: 0; text-align: left;\n  font-family: Vollkorn, \"Noto Serif JP\", \"Hiragino Mincho ProN\", \"Yu Mincho\", serif;\n}\nhtml body #pagetopAnchor .jt-search-empty .jt-search-suggestions h3 {\n  margin: 0 0 12px !important; padding: 0 !important;\n  font: 400 16px/1.55 \"Noto Serif JP\", \"Hiragino Mincho ProN\", \"Yu Mincho\", serif !important;\n  color: #493d32 !important;\n}\nhtml body #pagetopAnchor .jt-search-empty .jt-suggest-eyebrow {\n  display: block; margin-bottom: 4px; color: #826a36; font: 400 11px/1.35 Vollkorn, Georgia, serif; letter-spacing: .14em;\n}\nhtml body #pagetopAnchor .jt-search-empty .jt-search-suggestions ul { display: grid; gap: 8px; list-style: none; margin: 0 !important; padding: 0 !important; }\nhtml body #pagetopAnchor .jt-search-empty .jt-search-suggestions li { margin: 0 !important; padding: 0 !important; }\nhtml body #pagetopAnchor .jt-search-empty .jt-search-suggestions a {\n  box-sizing: border-box; position: relative; display: grid; gap: 2px; align-content: center; min-height: 52px;\n  padding: 9px 38px 9px 14px; background: #fcfbf8; border: 1px solid #bfad87; border-radius: 3px;\n  color: #302923 !important; font: 400 16px/1.35 Vollkorn, \"Noto Serif JP\", \"Hiragino Mincho ProN\", \"Yu Mincho\", serif !important;\n  text-align: left; text-decoration: none !important; overflow-wrap: anywhere;\n}\nhtml body #pagetopAnchor .jt-search-empty .jt-search-suggestions a::after {\n  content: \"\"; position: absolute; right: 17px; top: 50%; width: 6px; height: 6px;\n  border-top: 1px solid #907443; border-right: 1px solid #907443; transform: translateY(-50%) rotate(45deg);\n}\nhtml body #pagetopAnchor .jt-search-empty .jt-search-suggestions a:is(:hover,:focus-visible) { border-color: #907443; background: #f7f2e9; }\nhtml body #pagetopAnchor .jt-search-empty .jt-search-suggestions small { font-size: 12px; color: #79684c; }\nhtml body #pagetopAnchor .jt-search-empty .notfound.search { padding-inline: 0 !important; }\nhtml body #pagetopAnchor .jt-search-empty #search3 { width: 100% !important; max-width: none !important; }\nhtml body #pagetopAnchor .jt-search-empty #sinput3 {\n  background: #fcfbf8 !important; border: 1px solid #bfad87 !important; border-radius: 3px !important;\n  color: #302923 !important; font: 400 16px/1.4 Vollkorn, \"Noto Serif JP\", \"Hiragino Mincho ProN\", \"Yu Mincho\", serif !important;\n}\nhtml body #pagetopAnchor .jt-search-empty #sbtn3 { color: #826a36 !important; }\nhtml body #pagetopAnchor .jt-search-empty .notfound.search > h3 {\n  margin: 0 0 10px !important; font: 400 15px/1.5 \"Noto Serif JP\", \"Hiragino Mincho ProN\", \"Yu Mincho\", serif !important; color: #493d32;\n}\nhtml body #pagetopAnchor .jt-search-empty .notfound.search > h3::before { display: none !important; }";
    document.head.append(style);
  }
  function isShopSearch(form) {
    if (!(form instanceof HTMLFormElement) || form.method.toLowerCase() !== "get") return false;
    const target = new URL(form.action, location.href);
    return (target.origin === shopOrigin || target.origin === location.origin) && target.pathname.replace(/\/+$/, "") === "/search";
  }
  document.addEventListener("submit", event => {
    const form = event.target;
    if (!isShopSearch(form)) return;
    const input = form.querySelector('input[name="q"]:not([disabled])');
    if (!input) return;
    const match = corrected(input.value);
    if (match) input.value = match; // native GET still owns results, stock and price
  }, true);

  function navigation(root) {
    function fix(a) {
      const url = new URL(a.href, location.href);
      if (url.origin !== shopOrigin && url.origin !== location.origin) return;
      // BASE official preview wraps native paths; keep production routing unchanged.
      const previewPrefix = url.origin === location.origin && location.hostname === "admin.thebase.com"
        ? (url.pathname.match(/^\/shop_preview\/[^/]+(?=\/|$)/) || [""])[0] : "";
      const link = url.pathname.slice(previewPrefix.length).replace(/\/+$/, "");
      if (link === "/categories/7930113") {
        url.pathname = previewPrefix + subscription;
        a.href = url.href;
      }
      if (link === "/categories/7930118" || link === "/categories/6829207") {
        const li = a.closest("li");
        if (li && !li.querySelector("ul li")) li.classList.add("jt-nav-unlisted");
      }
    }
    const selector = 'a[href*="/categories/7930113"], a[href*="/categories/7930118"], a[href*="/categories/6829207"]';
    if (root.matches?.(selector)) fix(root);
    root.querySelectorAll?.(selector).forEach(fix);
  }
  function init() {
    const noItems = document.querySelector(".mainArea-inner .noItems");
    if (path === "/categories/7930113" && noItems) {
      const url = new URL(location.href);
      url.pathname = subscription;
      location.replace(url.href);
      return;
    }
    if (path === "/search" && noItems) {
      const url = new URL(location.href);
      const q = url.searchParams.get("q") || "";
      const match = corrected(q);
      if (match && Number(url.searchParams.get("page") || 1) <= 1) {
        url.searchParams.set("q", match);
        url.searchParams.delete("page");
        location.replace(url.href);
        return;
      }
      noItems.classList.add("jt-search-empty");
      const h = noItems.querySelector(".noItemsMessage");
      if (h) h.textContent = "該当するお茶が見つかりませんでした";
      const retry = noItems.querySelector(".notfound.search");
      if (retry) {
        const title = retry.querySelector("h3");
        if (title) title.textContent = "お茶の名前や曲名を変えて、もう一度検索";
        const input = retry.querySelector('input[name="q"]');
        if (input) {
          input.placeholder = label;
          input.setAttribute("aria-label", label);
        }
        const button = retry.querySelector('button[type="submit"]');
        if (button) button.setAttribute("aria-label", "検索");
        const categoryMap = noItems.querySelector(".categoryMap");
        if (categoryMap) categoryMap.before(retry);
      }
      styleSearchRecovery();
      showSimilar(q,noItems,retry);
    }
    if (path === "/" && !document.querySelector(".jt-home-shop-link")) {
      const slider = document.querySelector("#pagetopAnchor .flexslider");
      if (slider) {
        const link = document.createElement("a");
        link.className = "jt-home-shop-link";
        link.href = catalogue;
        link.textContent = "お茶を選ぶ";
        slider.after(link);
      }
    }
    navigation(document);
    // BASE can clone the menu after loading; update only the nodes it adds.
    new MutationObserver(records => {
      for (const record of records) record.addedNodes.forEach(navigation);
    }).observe(document.body, {childList: true, subtree: true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();

