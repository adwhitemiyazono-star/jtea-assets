/* JAZZ & TEA — site-wide polish v12
   Presentation only. Existing links, forms, purchase controls and data stay intact. */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add("jt-polish-v8","jt-polish-v9","jt-polish-v10","jt-polish-v11","jt-polish-v12");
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

  // v8: keep all existing links and membership controls; move the original LI.
  function navigationOrder() {
    for (const list of all('ul.staticNav.banner')) {
      const contact=q(':scope > li.contact',list);
      const note=q(':scope > li.freenav02',list);
      const membership=q(':scope > li.membership',list);
      if (!contact || !note || !membership || !q(':scope > li.about',list) || !q(':scope > li.freenav01',list)) continue;
      if (contact.nextElementSibling !== note) list.insertBefore(contact,note);
    }
    // BASE's mobile source menu and separately generated off-canvas copy.
    for (const list of all('.mobileNav > ul, .hc-offcanvas-nav .nav-content > ul')) {
      const items=[...list.children];
      const find=(test)=>items.find(li=>{const a=q(':scope > a[href]',li);return a && test(a.getAttribute('href'));});
      const contact=find(h=>/thebase\.com\/inquiry\//.test(h));
      const note=find(h=>/^https:\/\/note\.com\/jazzandtea\//.test(h));
      const about=find(h=>/\/about\/?$/.test(h));
      const official=find(h=>/^https:\/\/jtea\.jp\/?$/.test(h));
      const membership=items.find(li=>li.classList.contains('membership')&&q('.linktomypage',li));
      if(contact&&note&&about&&official&&membership&&contact.nextElementSibling!==note) list.insertBefore(contact,note);
    }
  }

  // Verified shop category labels — only recognized labels; preserve URLs.
  const categoryTranslations = {
    '種類から選ぶ':['By Tea Type','種類から選ぶ'],
    '色から選ぶ':['By Liquor Colour','色から選ぶ'],
    'JAZZの曲名から選ぶ(A–Z)':['By Jazz Tune (A–Z)','JAZZの曲名から選ぶ'],
    'JAZZの曲名から選ぶ(A-Z)':['By Jazz Tune (A–Z)','JAZZの曲名から選ぶ'],
    '気分・シーンから選ぶ':['By Mood & Occasion','気分・シーンから選ぶ'],
    '掲載ページから探す':['By Catalogue Page','掲載ページから探す'],
    'カタログ未掲載':['Not in Catalogue','カタログ未掲載'],
    'オンライン限定':['Exclusives','オンライン限定'],
    '紅茶':['Black Tea','紅茶'], '緑茶':['Green Tea','緑茶'],
    '白茶':['White Tea','白茶'], '烏龍茶':['Oolong Tea','烏龍茶'],
    '青茶':['Oolong Tea','青茶'], '黒茶':['Dark Tea','黒茶'],
    '黄茶':['Yellow Tea','黄茶'], 'ハーブティー':['Herbal Tea','ハーブティー'],
    'ルイボスティー':['Rooibos Tea','ルイボスティー'],
    'ノンカフェイン':['Caffeine-Free','ノンカフェイン'],
    'カフェインレス':['Decaffeinated','カフェインレス'],
    'ギフト':['Gifts','ギフト'], '茶器':['Teaware','茶器'],
    '雑貨':['Accessories','雑貨'], '定期便':['Subscription','定期便'],
    '赤':['Red','赤'], '青':['Blue','青'], '緑':['Green','緑'],
    '黄':['Yellow','黄'], '紫':['Purple','紫'], 'ピンク':['Pink','ピンク'],

  };
  function categoryLabels() {
    for (const a of all('ul.ChildCategories > li > a[href*="/categories/"]')) {
      if(a.dataset.jtV8Category || q('a,button,input,img,svg',a)) continue;
      const label=(a.getAttribute('aria-label')||a.textContent).normalize('NFKC').replace(/\s+/g,'').trim();
      const pair=categoryTranslations[label];
      if(!pair) continue;
      a.replaceChildren(span('jtea-subcat-en',pair[0],'en'),span('jtea-subcat-jp',pair[1],'ja'));
      a.setAttribute('aria-label',pair[0]+' / '+pair[1]);
      a.dataset.jtV8Category='1';
      a.dataset.jteaSubcat='true';
    }
  }

  // v10: match the verified desktop flyout and both mobile menu copies.
  // Relabel only plain-text category links; preserve anchor, href, events and hidden items.
  function navBilingual() {
    const selector = [
      '.sideArea .categoryNav.menu ul.category.normal-sub > li.category__item > a[href*="/categories/"]',
      '.mobileNav a.appsItemCategoryTag_lowerLink[href*="/categories/"]',
      '.hc-offcanvas-nav a.appsItemCategoryTag_lowerLink[href*="/categories/"]'
    ].join(',');
    for (const a of all(selector)) {
      if (a.dataset.jtV10Nav || a.children.length) continue;
      const original=norm(a.textContent);
      if (!original) continue;
      const key=original.normalize('NFKC').replace(/\s+/g,'').trim();
      let p=categoryTranslations[key];
      if (!p) {
        // Mobile lower menu contains existing English and Japanese on a single line.
        const mixed=original.match(/^([A-Za-z][A-Za-z\s&’'().,\-–]+?)\s+([\u3040-\u30ff\u3400-\u9fff].*)$/u);
        if (mixed) p=[norm(mixed[1]),norm(mixed[2])];
      }
      if (!p) continue;
      // Use the original Japanese for exact translation keys (including A–Z).
      const ja=categoryTranslations[key] ? original : p[1];
      a.replaceChildren(span('jt-v10-nav-en',p[0],'en'),span('jt-v10-nav-ja',ja,'ja'));
      a.classList.add('jt-v10-nav-pair');
      a.setAttribute('aria-label',p[0]+' / '+ja);
      a.dataset.jtV10Nav='1';
    }
  }

  function utilityEnd() {
    const f=q('#mainFooter #utilities');
    if(!f || q(':scope > .jt-v8-utility-end',f)) return;
    const g1=q(':scope > .utilityG1',f),g2=q(':scope > .utilityG2',f);
    if(!g1||!g2||!q(':scope > .utility.realstore',g2)) return;
    const social=q(':scope > .utility.sociallinks',g2), search=q(':scope > .widget.search',g2);
    if(!social && !search) return;
    const row=document.createElement('div');
    row.className='jt-v8-utility-end';
    if(social) row.append(social);
    if(search) row.append(search);
    f.append(row);
    f.classList.add('jt-v8-utilities');
  }

  // Enhance only rendered results, not BASE's query, pagination, or matches.
  // Count matching distinct terms first; favor product names, then product descriptors.
  const fold = s => (s||'').normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/[\s\p{P}\p{S}]/gu,'');
  const terms = [...new Set((new URLSearchParams(location.search).get('q')||'').normalize('NFKC').trim().split(/\s+/).map(fold).filter(Boolean))];
  const initialCardOrders=new WeakMap();
  function rankSearch() {
    if(path!=='/search'||terms.length<2) return;
    const grid=q('#itemthumbs');
    if(!grid) return;
    const cards=[...grid.children].filter(e=>e.matches('.item-box')&&q('.item-title',e));
    if(cards.length<2) return;
    let order=initialCardOrders.get(grid);
    if(!order) {order=new Map(); initialCardOrders.set(grid,order);}
    cards.forEach(c=>{if(!order.has(c))order.set(c,order.size);});
    function score(card) {
      const title=q('.item-title',card);
      const name=fold([q('.jtea-catalogue-name,.jt-polish-card-name',title)?.textContent,q('.jtea-catalogue-kana,.jt-polish-card-kana',title)?.textContent].filter(Boolean).join(' '));
      const desc=fold(title.textContent);
      let hits=0,weight=0;
      for(const t of terms) {
        if(name.includes(t)) {hits++;weight+=3;}
        else if(desc.includes(t)) {hits++;weight++;}
      }
      return [hits,weight];
    }
    const ranks=cards.map(c=>({c,s:score(c)}));
    // Leave BASE's order as it is when none of the displayed products matches both.
    if(!ranks.some(r=>r.s[0]===terms.length)) return;
    ranks.sort((a,b)=>b.s[0]-a.s[0]||b.s[1]-a.s[1]||order.get(a.c)-order.get(b.c));
    if(ranks.every((r,i)=>r.c===cards[i])) return;
    // Move only cards, leaving every non-card/pagination node in its original slot.
    const markers=cards.map(c=>{const mark=document.createComment('jt-rank');c.before(mark);return mark;});
    ranks.forEach((r,i)=>markers[i].replaceWith(r.c));
  }
  const v8Observed=new WeakSet();
  function listFinish() {
    for(const n of all('.jtea-catalogue-name,.jt-polish-card-name')) {
      n.classList.toggle('jt-v8-name-ja',jp(n.textContent));
    }
    rankSearch();
    if(!window.MutationObserver) return;
    for(const grid of all('#itemthumbs,#relatedItems,#viewhistoryBox')) {
      if(v8Observed.has(grid)) continue;
      v8Observed.add(grid);
      let queued=false;
      new MutationObserver(()=>{
        if(queued)return;
        queued=true;
        requestAnimationFrame(()=>{queued=false; listFinish();});
      }).observe(grid,{childList:true,subtree:true,characterData:true});
    }
  }

  // v9: a dedicated, compact fallback for BASE's no-match search page.
  // Preserve existing links, query, native form and dynamically generated suggestions.
  const v9Observed = new WeakSet();
  function v9MapLabel(a) {
    if (!a || a.dataset.jtV9Map || q('a,button,input,img,svg', a)) return;
    const label = norm(a.textContent);
    const direct = a.querySelector(':scope > span');
    const directEn = norm([...a.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' '));
    let p;
    if (direct && directEn && /[A-Za-z]/.test(directEn) && jp(direct.textContent)) {
      p = [directEn, norm(direct.textContent)];
    } else {
      p = categoryTranslations[label.normalize('NFKC').replace(/\s+/g,'')];
      if (!p) {
        const mixed = label.match(/^([A-Za-z][A-Za-z\s&’'().,\-–]+?)\s*([\u3040-\u30ff\u3400-\u9fff].*)$/u);
        if (mixed) p = [norm(mixed[1]), norm(mixed[2])];
      }
    }
    if (!p || !p[0] || !p[1]) return;
    a.replaceChildren(span('jt-v9-map-en',p[0],'en'),span('jt-v9-map-ja',p[1],'ja'));
    a.dataset.jtV9Map='1';
  }
  function v9Title(h,en,ja,match) {
    if(!h || h.dataset.jtV9Title || q('a,button,input,img,svg',h) || !match(norm(h.textContent))) return;
    h.replaceChildren(span('jt-v9-heading-en',en,'en'),span('jt-v9-heading-ja',ja,'ja'));
    h.classList.add('jt-v9-heading');
    h.dataset.jtV9Title='1';
  }
  function searchEmptyDesign() {
    if(path !== '/search') return;
    const empty=q('section.noItems');
    if(!empty || !q('.noItemsMessage',empty)) return;
    empty.classList.add('jt-v9-search');
    v9Title(q('.noItemsMessage',empty),'NO MATCHES','該当するお茶が見つかりませんでした',s=>s==='該当するお茶が見つかりませんでした');
    v9Title(q('.jt-search-suggestions > h3',empty),'SUGGESTED TEAS','もしかして、こちらのお茶ですか？',s=>s.includes('もしかして、こちらのお茶ですか'));
    v9Title(q('.notfound.search > h3',empty),'SEARCH AGAIN','お茶の名前や曲名で再検索',s=>s.includes('もう一度検索'));
    v9Title(q('.notfound.categoryMap > h3',empty),'BROWSE CATEGORIES','カテゴリーから探す',s=>s.includes('カテゴリーの一覧から探す'));
    for(const map of all('.notfound.categoryMap > ul#appsItemCategoryTag',empty)) {
      for(const a of all('li > a[href]',map)) v9MapLabel(a);
    }
    // Only the fallback section is observed, never the entire page.
    if(window.MutationObserver && !v9Observed.has(empty)) {
      v9Observed.add(empty);
      let queued=false;
      new MutationObserver(()=>{
        if(queued)return;
        queued=true;
        requestAnimationFrame(()=>{queued=false;searchEmptyDesign();});
      }).observe(empty,{subtree:true,childList:true});
    }
  }

  function run() {
    // Separate sections: one unexpected theme structure cannot disable the rest.
    for (const job of [
      staticTitles, footer, utilityEnd, navigationOrder, categoryLabels, navBilingual, bottomFooter, about, membership, product, watchTasting, homeClosing, () => {
        if (path === '/search') {
          root.classList.add('jt-polish-search');
          productCards(q('#itemthumbs'));
        }
      }, listFinish, searchEmptyDesign
    ]) {
      try { job(); } catch (e) { console.warn('[JAZZ & TEA polish]', e); }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, {once:true});
  else run();
  // Built-in Apps may populate review/recommendation/history areas after DOM ready.
  // A bounded retry, without a page-wide observer or overriding theme listeners.
  window.addEventListener('load', run, {once:true});
  setTimeout(()=>{navigationOrder(); categoryLabels(); navBilingual(); listFinish(); searchEmptyDesign();}, 600);
  setTimeout(()=>{navigationOrder(); categoryLabels(); navBilingual(); listFinish(); searchEmptyDesign();}, 1800);
  window.addEventListener('resize',staticTitles,{passive:true});
  // If the mobile drawer is initialized on first open, reorder its original nodes then.
  document.addEventListener('click',e=>{if(e.target.closest?.('.hc-nav-trigger')){requestAnimationFrame(()=>{navigationOrder();navBilingual();});setTimeout(()=>{navigationOrder();navBilingual();},250);}},true);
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
/* JAZZ & TEA | BASE first-lesson product, editorial layout.
   Presentation-only. Preserves the original item, product details, links,
   native reservation form, payment/shipping/date information and SEO metadata. */
(()=>{
  'use strict';
  if(!/^\/items\/171006352\/?$/.test(location.pathname))return;
  const page=document.documentElement, originalTitle='世界を旅するティーレッスン｜初回レッスン（TEA PASSPORT付き）';
  const newNode=(tag,cls,txt)=>{const el=document.createElement(tag); if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
  const css=`
html.jtea-lesson-v1 #item-body .jl-header .jtea-product-name{font-size:clamp(21px,3.8vw,30px)!important;line-height:1.42!important;font-weight:500!important;letter-spacing:.015em!important;text-wrap:balance}
html.jtea-lesson-v1 #item-body .jl-header .jtea-product-kana{margin:8px 0 6px!important;line-height:1.65!important;font-size:17px!important}
html.jtea-lesson-v1 #item-body .jl-passport{display:block;font-size:14px!important;color:#756b5e!important;line-height:1.5!important;letter-spacing:.025em!important}
html.jtea-lesson-v1 #item-body .jl-header .jtea-product-catch{font-size:clamp(17px,2.2vw,23px)!important;line-height:1.45!important;letter-spacing:.04em!important}
html.jtea-lesson-v1 #item-body .jl-header .jtea-product-catch-en{font-size:12px!important;font-style:italic!important}
html.jtea-lesson-v1 #item-body .jl-header{margin-bottom:12px!important}
html.jtea-lesson-v1 #itemAttention.jtea-purchase-info .preOrder{width:100%!important;background:transparent!important;margin:8px 0!important}
html.jtea-lesson-v1 #itemAttention.jtea-purchase-info .preOrder__label{color:#806631!important;border:1px solid #b9a477!important;border-radius:2px!important;background:transparent!important;margin:4px 0!important}
html.jtea-lesson-v1 #itemAttention.jtea-purchase-info .preOrder__data{box-sizing:border-box!important;width:100%!important;background:transparent!important;border:1px solid rgba(155,126,70,.45)!important;color:#51483f!important;font-weight:400!important;font-family:Vollkorn,"Noto Serif JP","Yu Mincho",serif!important;font-size:12px!important;line-height:1.6!important;margin:4px 0 8px!important;padding:10px 12px!important;white-space:normal!important;overflow-wrap:anywhere}
html.jtea-lesson-v1 #item_detail .jl-title{font-size:13px!important;font-weight:400!important;text-align:center!important;letter-spacing:.14em!important;line-height:1.45!important;margin:0 0 16px!important;color:#806631!important}
html.jtea-lesson-v1 #item_detail .jl-title-ja{display:block;font-family:Vollkorn,"Noto Serif JP","Yu Mincho",serif!important;font-size:19px!important;font-weight:500!important;color:#302923!important;letter-spacing:.035em!important;margin-top:3px!important}
html.jtea-lesson-v1 #item_detail .jl-content .jtea-product-jp{margin:0 0 14px!important}
html.jtea-lesson-v1 #item_detail .jl-content .jl-bullet{margin:0 0 5px!important}
html.jtea-lesson-v1 #item_detail .jl-notice{font-size:12px!important;color:#756b5e!important;line-height:1.7!important}
html.jtea-lesson-v1 #item_detail .jl-booking-link{display:block!important;box-sizing:border-box!important;text-align:center!important;padding:12px 9px!important;min-height:44px!important;background:#f9f7f0!important;border:1px solid #b4a070!important;color:#806631!important;text-decoration:none!important;font-size:14px!important;line-height:1.5!important}
html.jtea-lesson-v1 #item_detail .jl-booking-link:hover{text-decoration:underline!important}
@media(max-width:400px){html.jtea-lesson-v1 #item-body .jl-header .jtea-product-name{font-size:20px!important}html.jtea-lesson-v1 #item-body .jl-header .jtea-product-kana{font-size:15px!important}html.jtea-lesson-v1 #item-body .jl-passport{font-size:13px!important}}
`;
  function apply(){
    if(page.classList.contains('jtea-lesson-v1'))return;
    const root=document.querySelector('#item-body'),title=root?.querySelector('h1.itemTitle'),detail=document.querySelector('#item_detail'),desc=detail?.querySelector(':scope > p');
    if(!title||!detail||!desc||title.textContent.trim()!==originalTitle||title.children.length)return;
    const bookingLink=desc.querySelector('a');
    if(!bookingLink||bookingLink.getAttribute('href')!=='https://booking.jtea.jp/base-lesson/'||desc.querySelector('img,video,iframe,form,button,input,script'))return;
    // Break the native description into lines while retaining the original anchor and text.
    const lines=[[]]; for(const n of desc.childNodes){if(n.nodeName==='BR')lines.push([]);else lines.at(-1).push(n);}
    const ltext=ln=>ln.map(n=>n.textContent).join('').trim();
    const headings={'【セット内容】':['LESSON CONTENTS','セット内容'],'【ご予約について】':['RESERVATION','ご予約について'],'【お土産のお届けについて】':['DELIVERY','お土産のお届けについて']};
    if(ltext(lines[0])!=='一杯のお茶から、世界を旅する。'||!Object.keys(headings).every(x=>lines.some(ln=>ltext(ln)===x)))return;
    const header=newNode('div','jtea-product-header jtea-product-other jl-header');
    header.append(newNode('div','jtea-product-catch','一杯のお茶から、世界を旅する。'),newNode('div','jtea-product-catch-en','Explore the world through tea, one cup at a time.'),newNode('div','jtea-product-line'));
    title.before(header);
    title.setAttribute('aria-label',originalTitle);
    const name=newNode('span','jtea-product-name jtea-detail-ja','世界を旅するティーレッスン');
    const sub=newNode('span','jtea-product-kana','初回レッスン');
    sub.append(newNode('span','jl-passport','（TEA PASSPORT付き）'));
    title.replaceChildren(name,sub);header.append(title);
    const content=newNode('div','jtea-content jtea-other-content jl-content');
    for(const ln of lines.slice(1)){
      const t=ltext(ln);if(!t)continue;
      if(headings[t]){
        content.append(newNode('div','jtea-section-divider'));
        const h=newNode('h2','jl-title',headings[t][0]);h.append(newNode('span','jl-title-ja',headings[t][1]));content.append(h);
        continue;
      }
      const p=newNode('div','jtea-product-jp'+(t.startsWith('・')?' jl-bullet':t.startsWith('※')?' jl-notice':''));
      for(const n of ln)p.append(n); // move the original BASE anchor, keeping its attributes
      if(p.contains(bookingLink)){
        bookingLink.classList.add('jl-booking-link');
        bookingLink.textContent='レッスンのご予約はこちら';
        bookingLink.setAttribute('aria-label','レッスン専用予約ページ https://booking.jtea.jp/base-lesson/');
      }
      content.append(p);
    }
    desc.replaceWith(content);
    const style=newNode('style','',css);style.id='jtea-lesson-presentation-style';document.head.append(style);
    page.classList.add('jtea-product-v1','jtea-lesson-v1');
    document.querySelector('#itemAttention')?.classList.add('jtea-purchase-info');
    document.querySelectorAll('#price .tax').forEach(t=>t.classList.toggle('jtea-tax-bilingual',t.textContent.trim()==='税込'));
    const button=root.querySelector('#purchase_form button.purchaseButton__btn--addToCart');
    if(button&&!button.children.length&&button.textContent.trim()==='予約注文する'){
      button.replaceChildren(newNode('span','jd-button-en','RESERVE LESSON'),newNode('span','jd-button-jp','予約注文する'));
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
  window.addEventListener('load',apply,{once:true});
})();
