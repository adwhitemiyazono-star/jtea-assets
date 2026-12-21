/* JAZZ & TEA — site-wide polish v7
   Presentation only. Existing links, forms, purchase controls and data stay intact. */
(() => {
  'use strict';
  const root = document.documentElement;
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const q = (s, p = document) => p.querySelector(s);
  const all = (s, p = document) => [...p.querySelectorAll(s)];
  const norm = s => (s || '').replace(/\s+/g, ' ').trim();
  const jp = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s);
  const span = (className, str, lang) => {
    const e = document.createElement('span');
    e.className = className;
    e.textContent = str;
    if (lang) e.lang = lang;
    return e;
  };
  // Keep the original heading/link element and any handlers attached to it.
  // Only convert a verified, plain-text label; never replace interactive descendants.
  const canRelabel = e => e && !e.dataset.jtPolish && !q('a,button,input,select,textarea,img,svg', e);
  function pair(e, en, ja, cls, test) {
    if (!canRelabel(e) || !test(norm(e.textContent))) return false;
    e.replaceChildren(span('jt-polish-en', en, 'en'), span('jt-polish-jp', ja, 'ja'));
    e.classList.add(cls);
    e.dataset.jtPolish = '1';
    return true;
  }
  function heading(e, en, ja, test = s => s === ja) {
    return pair(e, en, ja, 'jt-polish-heading', test);
  }
  function cta(e, en, ja, test) {
    return pair(e, en, ja, 'jt-polish-cta', test);
  }
  const dtTranslations = {
    '所在地': 'Address', '住所': 'Address', 'TEL': 'Telephone',
    '電話番号': 'Telephone', '営業時間': 'Hours', '定休日': 'Closed',
    'メールアドレス': 'Email'
  };
  function details(dl) {
    if (!dl) return;
    dl.classList.add('jt-polish-details');
    for (const dt of all('dt', dl)) {
      if (dt.dataset.jtPolish) continue;
      const label = norm(dt.textContent);
      if (!dtTranslations[label] && label !== 'Email') continue;
      if (label === 'TEL') dt.replaceChildren(document.createTextNode('電話番号'), span('jt-polish-dt-en','TEL','en'));
      else if (label === 'Email') dt.replaceChildren(document.createTextNode('メール'), span('jt-polish-dt-en','Email','en'));
      else dt.append(span('jt-polish-dt-en', dtTranslations[label], 'en'));
      dt.dataset.jtPolish = '1';
    }
    // Keep existing links, punctuation and content. Numeric runs stay unbroken.
    for (const dd of all('dd',dl)) {
      if (dd.dataset.jtPolishNumbers) continue;
      const walker = document.createTreeWalker(dd,NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const n of nodes) {
        const parts = n.nodeValue.split(/(〒?\d+(?:[-:~〜～–]\d+)+)/g);
        if(parts.length < 2) continue;
        const frag = document.createDocumentFragment();
        parts.forEach((s,i)=>frag.append(i % 2 ? span('jt-polish-num',s) : document.createTextNode(s)));
        n.replaceWith(frag);
      }
      dd.dataset.jtPolishNumbers='1';
    }
  }
  function reservation(section, dl, link) {
    if (!section || !dl || q('.jt-polish-reservation',section)) return;
    const address = all('dd', dl).find(e=>/完全予約制/.test(e.textContent));
    if (!address && !(link && /完全予約制/.test(link.textContent))) return;
    const note=document.createElement('p');
    note.className='jt-polish-reservation';
    note.append(span('jt-polish-reservation-jp','完全予約制','ja'),
      span('jt-polish-reservation-sep',' / '),
      span('jt-polish-reservation-en','By Appointment Only','en'));
    dl.before(note);
    if(address && !address.children.length) {
      address.textContent=address.textContent.replace(/\s*[（(]プライベートサロン完全予約制[）)]\s*$/, '').trim();
    }
  }
  function paymentLogos(box) {
    for (const li of all('#payment ul > li',box)) {
      if (q('.jt-polish-payment-logos',li)) continue;
      const direct=[...li.children].filter(n=>n.tagName==='IMG');
      if (direct.length) {
        const wrap=document.createElement('div');
        wrap.className='jt-polish-payment-logos';
        direct[0].before(wrap);
        direct.forEach(img=>wrap.append(img));
      } else {
        const wrap=[...li.children].find(n=>n.tagName==='DIV' && q('img',n));
        if(wrap) wrap.classList.add('jt-polish-payment-logos');
      }
      if(q('.jt-polish-payment-logos',li)) li.classList.add('jt-polish-payment-row');
    }
  }
  function staticTitles() {
    const inner=q('.mainArea-inner');
    if(!inner) return;
    const title=q(':scope > .static.pagetitle',inner) || (path==='/search' && q(':scope > .pagetitle',inner));
    if(title) {
      root.classList.add('jt-polish-static');
      title.classList.add('jt-polish-page-title');
      const cs=getComputedStyle(inner);
      title.style.setProperty('--jt-pad-top',cs.paddingTop);
      title.style.setProperty('--jt-pad-left',cs.paddingLeft);
      title.style.setProperty('--jt-pad-right',cs.paddingRight);
    }
    const contact = q('.inquirySection');
    if (contact) {
      root.classList.add('jt-polish-contact');
      // BASE inserts a non-breaking space between the intro and form.
      // Remove only direct whitespace-only text nodes, not labels or fields.
      const intro = q(':scope > p', contact);
      const form = q(':scope > #ShopInquiryInquiryForm', contact);
      if (intro && form) {
        for (let n = intro.nextSibling; n && n !== form;) {
          const next = n.nextSibling;
          if (n.nodeType === Node.TEXT_NODE && !n.nodeValue.trim()) n.remove();
          n = next;
        }
      }
    }
    titleCover();
  }
  // The original theme uses ID-specific important rules. Only the two
  // verified title elements receive inline-important geometry on mobile.
  // Preserve any pre-existing inline declarations when returning to desktop.
  const titleOriginal = new WeakMap();
  function setTitleStyles(el, values) {
    if (!el) return;
    let old = titleOriginal.get(el);
    if (!old) { old = new Map(); titleOriginal.set(el, old); }
    for (const [property,value] of Object.entries(values)) {
      if (!old.has(property)) old.set(property,[el.style.getPropertyValue(property),el.style.getPropertyPriority(property)]);
      if (el.style.getPropertyValue(property)!==value || el.style.getPropertyPriority(property)!=='important')
        el.style.setProperty(property,value,'important');
    }
  }
  function restoreTitleStyles(el) {
    const old = el && titleOriginal.get(el);
    if (!old) return;
    for (const [property,[value,priority]] of old) {
      if (value) el.style.setProperty(property,value,priority);
      else el.style.removeProperty(property);
    }
    titleOriginal.delete(el);
  }
  function titleCover() {
    const contactTitle = q('#contact .inquirySection > h1');
    const title = contactTitle || (path === '/about' && q('.mainArea-inner > .jt-polish-page-title'));
    if (!title) return;
    const heading = contactTitle || q('h1,h2',title);
    if (!heading) return;
    if (!window.matchMedia('(max-width:767px)').matches) {
      restoreTitleStyles(title);
      if (heading!==title) restoreTitleStyles(heading);
      title.style.removeProperty('--jt-title-cover');
      return;
    }
    // Keep the measured padding stable while the visitor scrolls.
    if (window.scrollY > 2) return;
    const bars = [q('#headerwrap'),q('#mainHeader'),q('#mainHeader .headMessage'),q('#shoplogo')].filter(Boolean);
    const bottoms = bars.map(e => {
      const r=e.getBoundingClientRect(), cs=getComputedStyle(e);
      return r.height>0 && r.width>0 && r.bottom>0 && r.bottom<Math.min(280,window.innerHeight*.55) && cs.display!=='none' && cs.visibility!=='hidden' ? r.bottom : 0;
    });
    const top=title.getBoundingClientRect().top;
    const overlap=Math.max(0,Math.min(150,Math.ceil(Math.max(0,...bottoms)-top)));
    setTitleStyles(title,{
      'display':'block','box-sizing':'border-box','height':'auto','min-height':'0',
      'max-height':'none','padding-top':(22+overlap)+'px','padding-bottom':'22px',
      'padding-left':'16px','padding-right':'16px','text-align':'center'
    });
    setTitleStyles(heading,{
      'font-size':'clamp(20px,5.5vw,28px)','line-height':'1.4','font-weight':'400',
      'letter-spacing':'.025em','white-space':'normal','overflow-wrap':'break-word',
      'text-align':'center'
    });
    if (heading!==title) setTitleStyles(heading,{'margin':'0','padding':'0','height':'auto','min-height':'0'});
  }
  // Keep each existing footer link, destination, hidden state and cart behavior.
  // Only convert the known Japanese/default labels; leave translated labels alone.
  function bottomFooter() {
    const bar=q('#pagetopAnchor > .footerbar') || q('.footerbar');
    if (!bar) return;
    bar.classList.add('jt-polish-bottom-footer');
    const cart=q('.footerFunc #baseMenu li.cart > a',bar);
    const cartImage=cart && q(':scope > img',cart);
    if (cartImage && !q('.jt-polish-cart-label',cart)) {
      const label=span('jt-polish-cart-label','');
      label.append(span('jt-polish-cart-en','CART','en'),span('jt-polish-cart-ja','カート','ja'));
      cartImage.after(label);
      cartImage.alt='';
      cart.classList.add('jt-polish-cart-link');
    }
    const copyright=q(':scope > address',bar);
    if (copyright && !copyright.children.length && /All Rights Reserved\.\s*$/.test(copyright.textContent)) {
      const original=copyright.textContent.trim();
      const ending='All Rights Reserved.';
      copyright.replaceChildren(document.createTextNode(original.slice(0,-ending.length)),span('jt-polish-copyright-end',ending,'en'));
    }
    const defs=[
      ['top','HOME','トップページ',/^(HOME|トップページ)$/i],
      ['about','ABOUT US','ブランド紹介',/^ABOUT US ブランド紹介$/i],
      ['contact','CONTACT','お問い合わせ',/^(Contact Us|CONTACT お問い合わせ|お問い合わせ)$/i],
      ['membership','MEMBERSHIP TERMS','会員規約',/^会員規約$/],
      ['privacy','PRIVACY POLICY','プライバシーポリシー',/^プライバシーポリシー$/],
      ['law','LEGAL NOTICE','特定商取引法に基づく表記',/^特定商取引法に基づく表記$/]
    ];
    const nav=q('.pagenav',bar);
    if (!nav || !jp(nav.textContent)) return;
    for (const [cls,en,ja,re] of defs) {
      pair(q('li.'+cls+' > a',nav),en,ja,'jt-polish-footerlink',s=>re.test(s));
    }
  }
  function footer() {
    const f = q('#mainFooter #utilities');
    if (!f) return;
    const shipping = q('.utility.shipping', f);
    const payment = q('.utility.payment', f);
    const store = q('.utility.realstore', f);
    if (shipping) {
      heading(q('h3', shipping), 'Shipping & Delivery', '送料・配送について', s => /^(?:送料[・･]配送|送料|配送)について$/.test(s));
      cta(q('.read_more a', shipping), 'SHIPPING DETAILS', '詳しい送料はこちら', s => /^詳しい送料はこちら$/.test(s));
    }
    if (payment) {
      heading(q('h3', payment), 'Payment Methods', 'お支払い方法について', s => /^お支払[い]?方法について$/.test(s));
      cta(q('.read_more a', payment), 'PAYMENT DETAILS', 'お支払い方法のご案内', s => /^詳しいお支払[い]?方法のご案内$/.test(s));
    }
    if (store) {
      heading(q('h3', store), 'About JAZZ & TEA', 'JAZZ & TEAについて', s => /^JAZZ\s*&\s*TEA\s*について$/i.test(s));
      const dl = q('dl', store);
      const link=q('.read_more a',store);
      reservation(store,dl,link);
      details(dl);
      cta(link, 'PRIVATE SALON', 'サロンのご案内', s => /JAZZ\s*&\s*TEA.*プライベートサロン.*完全予約制/i.test(s) && !!q('.jt-polish-reservation', store));
    }
    const g1 = q('.utilityG1',f);
    const g2 = q('.utilityG2',f);
    const banner = g2 && q(':scope > .utility.imgbanner',g2);
    if(g1 && banner) {
      g1.append(banner);
      f.classList.add('jt-polish-footer-balanced');
    }
    // The original photos/links and payment availability are preserved.
    // Preserve field name, form action, search URL and existing label in other locales.
    const search = q('#search2 #sinput2', f);
    if (search && jp(search.getAttribute('placeholder') || '')) {
      search.setAttribute('placeholder', 'お茶を探す / Search');
    }
  }

  function about() {
    if (path !== '/about') return;
    const box = q('.static_wrap#about');
    if (!box) return;
    root.classList.add('jt-polish-about');
    const bio = q('.shopbio', box);
    // The existing Japanese copy and award names are preserved verbatim.
    // Insert a matching condensed English brand introduction only for the
    // verified Japanese text; never overwrite later editorial revisions.
    if (bio && !q('.jt-polish-bio-en', box) &&
        /音楽を味覚へ翻訳する文化体験/.test(bio.textContent) &&
        /倉敷/.test(bio.textContent) && /London Design Awards/i.test(bio.textContent) &&
        /AVPA/i.test(bio.textContent)) {
      const h = document.createElement('h3');
      h.className = 'jt-polish-heading jt-polish-about-heading';
      h.append(span('jt-polish-en', 'ABOUT JAZZ & TEA', 'en'),
        span('jt-polish-jp', 'お茶の新たな、可能性を求めて。', 'ja'));
      bio.before(h);
      const en = document.createElement('p');
      en.className = 'jt-polish-bio-en';
      en.lang = 'en';
      en.textContent = 'Born in Kurashiki, Japan, JAZZ & TEA explores the art of translating music into taste. Through original tea blends, we invite you to discover the rich cultures, aromas and flavours of tea.';
      bio.after(en);
      // Keep existing Japanese text; move only the two exact award lines.
      const awards = [...bio.childNodes].filter(n => n.nodeType===Node.TEXT_NODE &&
        /^(London Design Awards|AVPA Teas of the World)/i.test(n.nodeValue.trim()) &&
        !n.nodeValue.trim().includes('\n'));
      if(awards.length===2) {
        const block=document.createElement('div');
        block.className='jt-polish-bio-awards';
        const label=document.createElement('p');
        label.className='jt-polish-awards-label';
        label.textContent='INTERNATIONAL AWARDS';
        const grid=document.createElement('div');
        grid.className='jt-polish-awards-grid';
        for(const n of awards) {
          const p=document.createElement('p');
          const original=n.nodeValue.trim();
          const match=original.match(/^(London Design Awards 2026) Silver Winner$/i) ||
                      original.match(/^(AVPA Teas of the World 2025) Bronze Award$/i);
          if (match) {
            const isSilver = /silver winner$/i.test(original);
            p.append(span('jt-polish-award-name',match[1],'en'),
              span('jt-polish-award-medal',isSilver ? '銀賞 — SILVER AWARD' : '銅賞 — BRONZE AWARD'));
          } else {
            p.lang='en';
            p.textContent=original;
          }
          const prev=n.previousSibling;
          if(prev && prev.nodeName==='BR')prev.remove();
          n.remove();grid.append(p);
        }
        block.append(label,grid);en.after(block);
      }

    }
    const defs = [
      ['#shopinfo', 'Shop Information', '店舗情報', /店舗情報|ショップ情報|店舗について|JAZZ\s*&\s*TEAについて/i],
      ['#access', 'Private Salon', 'アクセス・完全予約制', /アクセス|完全予約制|プライベートサロン/],
      ['#payment', 'Payment Methods', 'お支払い方法について', /支払/],
      ['#shipping', 'Shipping & Delivery', '送料・配送について', /送料|配送|発送/]
    ];
    for (const [sel, en, ja, matcher] of defs) {
      const section = q(sel, box);
      if (!section) continue;
      const h = q('h3', section);
      // Use the actual Japanese caption, rather than silently changing it.
      if (h) heading(h, en, norm(h.textContent), s => jp(s) && matcher.test(s));
      if (sel === '#shopinfo') {
        const dl=q('dl',section);
        reservation(section,dl,null);
        details(dl);
      }
      if (sel === '#payment') paymentLogos(box);
    }
    // Format the existing shipping prose only if it really is separated by
    // the published ⸻ marker. Preserve section heading/body text, not rewrite.
    const ship = q('#shipping', box);
    if (ship && !q('.jt-polish-shipping-part', ship)) {
      for (const n of [...ship.childNodes]) {
        if (n.nodeType !== Node.TEXT_NODE || !n.nodeValue.includes('⸻')) continue;
        const raw = n.nodeValue;
        const parts = raw.split('⸻').map(s => s.trim()).filter(Boolean);
        if (parts.length < 2) continue;
        const segments = parts.map(s => s.split(/\r?\n/).map(l => l.trim()).filter(Boolean));
        if (!segments.every(lines => lines.length >= 2 && lines[0].length <= 65)) continue;
        const frag = document.createDocumentFragment();
        for (const lines of segments) {
          const item = document.createElement('section');
          item.className = 'jt-polish-shipping-part';
          const h = document.createElement('h4');
          h.textContent = lines[0];
          const p = document.createElement('p');
          p.textContent = lines.slice(1).join('\n');
          item.append(h, p);
          frag.append(item);
        }
        n.replaceWith(frag);
      }
    }
  }
  function membership() {
    if (path !== '/membership') return;
    root.classList.add('jt-polish-membership');
    const area = q('.mainArea-inner');
    if (!area) return;
    heading(q('.reward-list > h3.title', area), 'Member Rewards', '特典一覧');
    heading(q('.register > h3.heading', area), 'Join the Membership', '会員登録する');
  }

  // Tea Tasting: improve presentation only, without editing the actual catalogue
  // name, link, image, price, or product data. The catalogue script can load
  // asynchronously, so observe only the existing listing/recommendation roots.
  const tastingObserved=new WeakSet();
  const tastingJP=/^(お試し(?:ティーバッグ1個|茶葉1杯分[（(]2\s*g[）)]))(\s*)(【[A-CＡ-Ｃ]タイプ】)$/;
  const tastingEN=/^(Single-Serving (?:Tea Bag|Loose Leaf Tea\s*\(2\s*g\)))(\s*)(—\s*Type\s+[ABC])$/i;
  function tastingLine(e,re,lang) {
    if (!e || e.children.length || q('.jt-polish-tasting-type',e)) return;
    const text=e.textContent;
    const m=text.match(re);
    if (!m) return;
    const frag=document.createDocumentFragment();
    const unit=/([（(]2\s*g[）)])/i;
    for (const [i,part] of m[1].split(unit).entries()) {
      if (!part) continue;
      frag.append(i%2 ? span('jt-polish-tasting-unit',part,lang) : document.createTextNode(part));
    }
    if (m[2]) frag.append(document.createTextNode(m[2]));
    frag.append(span('jt-polish-tasting-type',m[3],lang));
    e.replaceChildren(frag);
  }
  function tastingTypes(scope=document) {
    for (const title of all('.item-meta .item-title.jtea-catalogue-title, .item-title.jtea-catalogue-title',scope)) {
      const name=q('.jtea-catalogue-name',title);
      if (!name || norm(name.textContent)!=='Tea Tasting') continue;
      tastingLine(q('.jtea-catalogue-jp',title),tastingJP,'ja');
      tastingLine(q('.jtea-catalogue-en',title),tastingEN,'en');
    }
  }
  function watchTasting() {
    tastingTypes();
    if (!window.MutationObserver) return;
    for (const el of all('#itemthumbs,#relatedItems,#viewhistoryBox')) {
      if (tastingObserved.has(el)) continue;
      tastingObserved.add(el);
      const observer=new MutationObserver(()=>tastingTypes(el));
      observer.observe(el,{childList:true,subtree:true,characterData:true});
    }
  }
  function productCards(scope) {
    if (!scope) return;
    for (const e of all('.item-box .item-meta .item-title, .item-box .item-title', scope)) {
      if (!canRelabel(e) || e.querySelector('[class*="jtea-"],[class*="jt-polish-"]')) continue;
      if (e.children.length) continue;
      const original = norm(e.textContent);
      // Only split verified product-title format: English（読み）｜日本語の特徴.
      const m = original.match(/^(.+?)\s*[（(]([^）)]+)[）)]\s*(?:[｜|]\s*(.+))?$/);
      if (!m || !jp(m[2]) || jp(m[1]) || !/[A-Za-z]/.test(m[1])) continue;
      e.replaceChildren(span('jt-polish-card-name', m[1].trim(), 'en'),
        span('jt-polish-card-kana', m[2].trim(), 'ja'));
      if (m[3]) e.append(span('jt-polish-card-description', m[3].trim(), 'ja'));
      e.classList.add('jt-polish-card-title');
      e.dataset.jtPolish = '1';
    }
  }
  function product() {
    if (!/^\/items\/\d+\/?$/.test(path)) return;
    root.classList.add('jt-polish-product');
    const reviews = q('#x_reviewAccordion h2.review01__title');
    if (reviews && !reviews.children.length) heading(reviews, 'Customer Reviews', norm(reviews.textContent),
      s => /レビュー/.test(s));
    const rel = q('#relatedItems-title');
    if (rel) heading(rel, 'You May Also Like', norm(rel.textContent),
      s => /おすすめ|関連商品|こちらも|他の商品/.test(s));
    const history = q('#viewhistoryBox h3.itemDetail-undersection');
    if (history) heading(history, 'Recently Viewed', norm(history.textContent),
      s => /最近|閲覧|チェック/.test(s));
    productCards(q('#relatedItems'));
    productCards(q('#viewhistoryBox'));
  }

  // Homepage closing picture. Break the existing headline at its natural
  // phrase boundary without changing the copy or touching either link.
  function homeClosing() {
    if (path !== '/') return;
    const h = q('#homecatvisual > .hero > h2');
    if (!canRelabel(h) || h.children.length || norm(h.textContent) !== '一杯のお茶から、広がる世界。') return;
    h.replaceChildren(
      span('jt-polish-home-phrase','一杯のお茶から、','ja'),
      span('jt-polish-home-phrase','広がる世界。','ja')
    );
    h.dataset.jtPolish = '1';
  }

  function run() {
    // Separate sections: one unexpected theme structure cannot disable the rest.
    for (const job of [
      staticTitles, footer, bottomFooter, about, membership, product, watchTasting, homeClosing, () => {
        if (path === '/search') {
          root.classList.add('jt-polish-search');
          productCards(q('#itemthumbs'));
        }
      }
    ]) {
      try { job(); } catch (e) { console.warn('[JAZZ & TEA polish]', e); }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, {once:true});
  else run();
  // Built-in Apps may populate review/recommendation/history areas after DOM ready.
  // A bounded retry, without a page-wide observer or overriding theme listeners.
  window.addEventListener('load', run, {once:true});
  window.addEventListener('resize',staticTitles,{passive:true});
  if (path === '/about' || /contact|inquiry/i.test(path) || q('.inquirySection')) {
    // Recalculate after layout/font loading and when the top returns into view.
    requestAnimationFrame(titleCover);
    setTimeout(titleCover,250);
    setTimeout(titleCover,1000);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(titleCover);
    window.addEventListener('scroll', () => {
      if (window.scrollY <= 2) titleCover();
    }, {passive:true});
  }
  if (/^\/items\/\d+\/?$/.test(path)) {
    setTimeout(run, 800);
    setTimeout(run, 2200);
  }
})();
