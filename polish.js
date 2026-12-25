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

/* JAZZ & TEA — TEA FINDER v3 — independent view with native category navigation. Public tea links only; no checkout, stock, price or tracking changes. */
(() => {
  'use strict';
  const DATA = [{"id":"59617004","title":"Someday My Prince Will Come（いつか王子様が）","subtitle":"ローズとバニラ香る紅茶","url":"https://www.jtea.shop/items/59617004","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0914ddac5037bf88473841cb14e44cc4.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1700,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ワルツ／クラシック","ポップス／映画音楽"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","甘やか"],"reason":"甘い旋律が、時間を包む。ローズとバニラ香る紅茶。","source":"https://www.jtea.shop/items/59617004","music":"Someday My Prince Will Come / Frank Churchill （Inspired by Bill Evans Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"紅茶（インド、スリランカ）、ローズペタル（モロッコ）、バニラビーンズ（パプアニューギニア）","subtitleEn":"Black Tea with Rose & Vanilla"},{"id":"96282195","title":"Joy To The World（ジョイトゥザワールド）","subtitle":"オレンジとバニラ香る冬のスパイス紅茶","url":"https://www.jtea.shop/items/96282195","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0d6eeeb576acd21e3830f3eacc3e3e32.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":true,"genres":["ポップス／映画音楽"],"moods":["おだやか","ノスタルジック"],"tastes":["フローラル","柑橘","スパイス","甘やか"],"reason":"冬の香りが、静かに広がる。オレンジとバニラ香る冬のスパイス紅茶。","source":"https://www.jtea.shop/items/96282195","music":"Joy To The World / George Friedrich Handel （Inspired by Nat king Cole)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（インド）、オレンジピール、バニラビーンズ、シナモン、スターアニス、クローブ、マリーゴールド、サフラワー","subtitleEn":"Winter Spiced Black Tea with Orange & Vanilla"},{"id":"74856155","title":"La Vie en Rose（ラヴィアンローズ）","subtitle":"花とスパイスの甘酸っぱいハーブティー","url":"https://www.jtea.shop/items/74856155","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3b2a79e16f6250c9895d221c66c17de5.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["華やか","ロマンティック"],"tastes":["フローラル","柑橘","フルーティー","スパイス","甘やか","深いコク"],"reason":"甘酸っぱい、愛の熱情。花とスパイスの甘酸っぱいハーブティー。","source":"https://www.jtea.shop/items/74856155","music":"La Vie en Rose / Edith Piaf （Inspired by Nicki Parott）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜"],"ingredients":"ローズヒップ （チリ）、ハイビスカス（エジプト）、シナモン（スリランカ ）、オレンジピール（タンザニア）、クローブ（インドネシア）、ピンクペッパー（マダガスカル）","subtitleEn":"Sweet-Tart Herbal Tea with Flowers & Spices"},{"id":"74877726","title":"The Good Life（ザ・グッドライフ）","subtitle":"花束のように香る和紅茶","url":"https://www.jtea.shop/items/74877726","image":"https://baseec-img-mng.akamaized.net/images/item/origin/e3ef02807fb893c853097fd807a61644.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["華やか","おだやか"],"tastes":["フローラル","甘やか"],"reason":"花束のように、やわらかく広がる。花束のように香る和紅茶。","source":"https://www.jtea.shop/items/74877726","music":"The Good Life /Sacha Distel （Inspired by Tony Bennett)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夜","読書・休憩"],"ingredients":"紅茶（宮崎県）、ローズペタル（モロッコ）、エルダーフラワー（アルバニア）、ヒース（フランス）、マリーゴールド（エジプト）","subtitleEn":"Bouquet-Scented Japanese Black Tea"},{"id":"89485056","title":"Velvet Moon（ベルベットムーン）","subtitle":"倉敷産オリーブの深紅のハーブティー","url":"https://www.jtea.shop/items/89485056","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c062b3484f69b69a93edd61aa2500f2e.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","洗練"],"tastes":["フルーティー","深いコク"],"reason":"夜の縁に触れる、やわらかな月光。倉敷産オリーブの深紅のハーブティー。","source":"https://www.jtea.shop/items/89485056","music":"Velvet Moon /Tommy Flanagan (Inspired by Tommy Flanagan Trio)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜"],"ingredients":"ローズヒップ(チリ)、ハイビスカス(エジプト)、ステビア(中国)、ラベンダー(アルバニア)、バタフライピー(ラオス)、オリーブの葉(倉敷)","subtitleEn":"Crimson Herbal Tea with Kurashiki Olive"},{"id":"82766124","title":"Pretend（プリテンド）","subtitle":"ゆずとバニラ香るスパイスティー","url":"https://www.jtea.shop/items/82766124","image":"https://baseec-img-mng.akamaized.net/images/item/origin/fd4b712ea027e87160b12c991983ce32.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2000,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["柑橘","フルーティー","スパイス","爽やか","甘やか"],"reason":"ゆずのほろ苦さが、冬の午後に寄り添う。ゆずとバニラ香るスパイスティー。","source":"https://www.jtea.shop/items/82766124","music":"Pretend / Dan Belloc & Lew Douglas & Cliff Parman & Frank Lavere （Inspired by Nat King Cole)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ローズヒップ（チリ）、カルダモン、シナモン、 バニラビーンズ、ゆずピール（徳島県）","subtitleEn":"Spiced Tea with Yuzu & Vanilla"},{"id":"40323525","title":"A Lover’s Concerto（ラヴァーズ・コンチェルト）","subtitle":"ジュニパーベリーとミント香る紅茶","url":"https://www.jtea.shop/items/40323525","image":"https://baseec-img-mng.akamaized.net/images/item/origin/4cc1fae38f96e7013acc0a162bc2958e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽","ワルツ／クラシック"],"moods":["軽やか","おだやか"],"tastes":["フルーティー","爽やか"],"reason":"森の息づかいが、ふんわりと。ジュニパーベリーとミント香る紅茶。","source":"https://www.jtea.shop/items/40323525","music":"A Lover’s Concerto / Sandy Linzer & Denny Randell （Inspired by Sarah Lois Vaughan)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"紅茶（中国）、ジュニパーベリー（ブルガリア）、ローズマリー（アルバニア）、ペパーミント（エジプト）","subtitleEn":"Black Tea with Juniper Berry & Mint"},{"id":"21932874","title":"’S Wonderful（ス・ワンダフル）","subtitle":"華やかなフローラル紅茶","url":"https://www.jtea.shop/items/21932874","image":"https://baseec-img-mng.akamaized.net/images/item/origin/5bf4456f2a8d8e5641e63561eab9bc8c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","軽やか"],"tastes":["フローラル","柑橘","甘やか"],"reason":"浮き立つ気持ちを、抑えない。華やかなフローラル紅茶。","source":"https://www.jtea.shop/items/21932874","music":"’S Wonderful / George Gershwin （Inspired by Diana Krall）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（スリランカ）、ローズペタル（ モロッコ）、ラベンダー（アルバニア）、リンデン（コソボ）、オレンジピール（タンザニア）","subtitleEn":"Radiant Floral Black Tea"},{"id":"127152550","title":"C’est si Bon（セ・シ・ボン）","subtitle":"ローズと柑橘香る釜炒り緑茶","url":"https://www.jtea.shop/items/127152550","image":"https://baseec-img-mng.akamaized.net/images/item/origin/5535e4da7b63fc8e1950d2fe56d054d1.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2000,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","軽やか"],"tastes":["フローラル","柑橘","爽やか","香ばしい"],"reason":"透き通る、歓び。ローズと柑橘香る釜炒り緑茶。","source":"https://www.jtea.shop/items/127152550","music":"C’est si bon / Henri Betti （Inspired by Thomas Dutron）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","読書・休憩","リフレッシュ"],"ingredients":"緑茶（熊本県-お茶のカジハラ）、レモンバーベナ(トルコ)、ローズペタル(モロッコ)","subtitleEn":"Pan-fired Green Tea with Rose & Citrus"},{"id":"23677313","title":"Misty（ミスティ）","subtitle":"花々が香る甘やかなルイボスティー","url":"https://www.jtea.shop/items/23677313","image":"https://baseec-img-mng.akamaized.net/images/item/origin/bcc547456cf67bc6ac5026d43f3e7f7e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"霧のち、甘美。花々が香る甘やかなルイボスティー。","source":"https://www.jtea.shop/items/23677313","music":"Misty / Erroll Garner （Inspired by Kei Kobayashi）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夜","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、ローズペタル、ステビア、レモンバーベナ、オレンジピール","subtitleEn":"Sweet Floral Rooibos Tea"},{"id":"52982172","title":"Satin Doll（サテンドール）","subtitle":"ルビー色のハイビスカス＆ローズヒップティー","url":"https://www.jtea.shop/items/52982172","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6240597a1ceb8247a8e78e6a384d73ec.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","洗練"],"tastes":["フルーティー","甘やか"],"reason":"ルビーが、そっと煌めく。ルビー色のハイビスカス＆ローズヒップティー。","source":"https://www.jtea.shop/items/52982172","music":"Satin Doll / Duke Ellington & Billy Strayhorn （Inspired by Carol Sloane）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","リフレッシュ"],"ingredients":"ハイビスカス（エジプト）、ローズヒップ（チリ） 、ステビア（パラグアイ）","subtitleEn":"Ruby Hibiscus & Rosehip Tea"},{"id":"52979634","title":"My Favorite Things（マイ・フェイバリット・シングス）","subtitle":"アップルとシナモン香る紅茶","url":"https://www.jtea.shop/items/52979634","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d2322e9d35f888cb76cc4cbca8d8bd01.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","ワルツ／クラシック"],"moods":["おだやか","ノスタルジック"],"tastes":["フルーティー","スパイス","甘やか"],"reason":"心がほどける、甘い余韻。アップルとシナモン香る紅茶。","source":"https://www.jtea.shop/items/52979634","music":"My Favorite Things / Richard Rodgers （Inspired by Lauren Henderson)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（スリランカ）、アップルピース（ハンガリー）、カモミール（エジプト）、ローズヒップ （チリ）、シナモン（スリランカ）","subtitleEn":"Black Tea with Apple & Cinnamon"},{"id":"52982366","title":"No Moon at All（ノームーン・アットオール）","subtitle":"バニラ香るケニア紅茶","url":"https://www.jtea.shop/items/52982366","image":"https://baseec-img-mng.akamaized.net/images/item/origin/2e00f8cc5fe27feb4955e843d837f358.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","ノスタルジック"],"tastes":["甘やか","深いコク"],"reason":"月のない夜に。バニラ香るケニア紅茶。","source":"https://www.jtea.shop/items/52982366","music":"No Moon at All / David Mann &Redd Evans","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"紅茶（ケニア）、バニラビーンズ（パプアニューギニア）","subtitleEn":"Kenyan Black Tea with Vanilla"},{"id":"44788230","title":"So What（ソー・ホワット）","subtitle":"柑橘香るアールグレイ","url":"https://www.jtea.shop/items/44788230","image":"https://baseec-img-mng.akamaized.net/images/item/origin/1d78b2738daed0cc6856804f08877689.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["軽やか","洗練"],"tastes":["柑橘","爽やか"],"reason":"ふと立ち止まる、澄んだひととき。柑橘香るアールグレイ。","source":"https://www.jtea.shop/items/44788230","music":"So What / Miles Davis","confidence":"medium","metadataSources":["https://milesdavis.com/albums/kind-of-blue/"],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","リフレッシュ"],"ingredients":"紅茶（中国）、ベルガモットピール（ イタリア）、オレンジピール（タンザニア）","subtitleEn":"Citrus-Scented Earl Grey"},{"id":"52979509","title":"Autumn Leaves（枯葉）","subtitle":"シナモンとアニス香るルイボスティー","url":"https://www.jtea.shop/items/52979509","image":"https://baseec-img-mng.akamaized.net/images/item/origin/7505b19787c97619d74be6d07467163c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["スパイス","甘やか","深いコク"],"reason":"季節の移ろい、ほろ苦い甘さ。シナモンとアニス香るルイボスティー。","source":"https://www.jtea.shop/items/52979509","music":"Autumn Leaves / Joseph Kosma （Inspired by Nicki Parott）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夕暮れ","夜","読書・休憩","食事・お菓子"],"ingredients":"ルイボス（南アフリカ）、リコリス（中国）、ダンデライオン （ポーランド）、アニス（エジプト）、シナモン（スリランカ）","subtitleEn":"Rooibos Tea with Cinnamon & Anise"},{"id":"82692342","title":"Nica’s Dream（ニカの夢）","subtitle":"ペッパーとカルダモン香る鉄観音烏龍茶","url":"https://www.jtea.shop/items/82692342","image":"https://baseec-img-mng.akamaized.net/images/item/origin/8706e9027fe9d5ec45cd067d44e41c63.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ボサノヴァ／ラテン"],"moods":["情熱的","洗練"],"tastes":["スパイス"],"reason":"スパイスがささやく、熱を帯びた空気。ペッパーとカルダモン香る鉄観音烏龍茶。","source":"https://www.jtea.shop/items/82692342","music":"Nica’s Dream / Horace Silver （Inspired by Horace Silver Qiuntet)","confidence":"medium","metadataSources":["https://store.bluenote.com/collections/rewards-eligible/products/kenny-burrell-k-b-blues-lp-blue-note-tone-poet-series"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"鉄観音（中国）、ブラックペッパー、ピンクペッパー、カルダモン、ジンジャー","subtitleEn":"Tieguanyin Oolong with Pepper & Cardamom"},{"id":"44788494","title":"By Myself（バイ・マイセルフ）","subtitle":"クローブとオレンジ香るアッサム紅茶","url":"https://www.jtea.shop/items/44788494","image":"https://baseec-img-mng.akamaized.net/images/item/origin/69600302e338c86c15ac3b7e1c74d457.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ノスタルジック","おだやか"],"tastes":["柑橘","スパイス","深いコク"],"reason":"冬の空気が、やさしく深まる。クローブとオレンジ香るアッサム紅茶。","source":"https://www.jtea.shop/items/44788494","music":"By Myself / Arthur Schwartz & Howard Dietz （Inspired by Helen Merrill)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"アッサム紅茶（インド）、クローブ（インドネシア）、オレンジピール（タンザニア）","subtitleEn":"Assam Black Tea with Clove & Orange"},{"id":"44794786","title":"Nebulosa（ネブロサ）","subtitle":"黒文字香るブレンド緑茶","url":"https://www.jtea.shop/items/44794786","image":"https://baseec-img-mng.akamaized.net/images/item/origin/22e57b3fc30c9166ddfac1f161ac6a57.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","洗練"],"tastes":["爽やか"],"reason":"静けさが、ほどけていく。黒文字香るブレンド緑茶。","source":"https://www.jtea.shop/items/44794786","music":"Nebulosa / Tenorio Jr.","confidence":"medium","metadataSources":["https://mrbongo.bandcamp.com/album/embalo"],"caffeine":"カフェインを含む","occasions":["朝・午前","リフレッシュ"],"ingredients":"緑茶（静岡、鹿児島）、黒文字（島根県）","subtitleEn":"Green Tea with Kuromoji"},{"id":"75521798","title":"Impressions（インプレッションズ）","subtitle":"ローズマリーとラベンダー香るほうじ茶","url":"https://www.jtea.shop/items/75521798","image":"https://baseec-img-mng.akamaized.net/images/item/origin/46a78c644a643b1ec9e3ba9064cdfd2b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","洗練"],"tastes":["フローラル","香ばしい"],"reason":"そっと気持ちを切り替える香りの余韻。ローズマリーとラベンダー香るほうじ茶。","source":"https://www.jtea.shop/items/75521798","music":"Impressions / John Coltrane （Inspired by John Coltrane)","confidence":"medium","metadataSources":["https://www.johncoltrane.com/biography/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩","リフレッシュ"],"ingredients":"ほうじ茶（静岡県）、ローズマリー、ラベンダー","subtitleEn":"Hojicha with Rosemary & Lavender"},{"id":"82692287","title":"Black Orpheus（黒いオルフェ）","subtitle":"カカオとベルガモット香る紅茶","url":"https://www.jtea.shop/items/82692287","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c66441ec1552e5c350b7fa9453805f36.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ボサノヴァ／ラテン","ポップス／映画音楽"],"moods":["ノスタルジック","洗練"],"tastes":["フローラル","柑橘","爽やか","深いコク"],"reason":"夜の境界に漂う、深い余韻。カカオとベルガモット香る紅茶。","source":"https://www.jtea.shop/items/82692287","music":"Black Orpheus / Luiz Bonf （Inspired by Miles Davis)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（インド、ケニア）、カカオニブ、ベルガモットピール、リンデン","subtitleEn":"Black Tea with Cacao & Bergamot"},{"id":"52982182","title":"Stella by Starlight（星影のステラ）","subtitle":"花と果実のハーブティー","url":"https://www.jtea.shop/items/52982182","image":"https://baseec-img-mng.akamaized.net/images/item/origin/48ed5c423153a71e6223512240eb0066.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","フルーティー","爽やか"],"reason":"夜空を見上げるように、ひと息。花と果実のハーブティー。","source":"https://www.jtea.shop/items/52982182","music":"Stella by Starlight / Victor Young & Ned Washington （Inspired by Nikki Yanofsky)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夕暮れ","読書・休憩"],"ingredients":"アップルピース（ハンガリー）、ローズヒップ（チリ） 、ラベンダー(アルバニア）、バタフライピー（ラオス）、ハイビスカス（エジプト）","subtitleEn":"Herbal Tea with Flowers & Fruit"},{"id":"40324011","title":"My Funny Valentine（マイファニー・バレンタイン）","subtitle":"ベルガモットとラベンダー香るダージリン紅茶","url":"https://www.jtea.shop/items/40324011","image":"https://baseec-img-mng.akamaized.net/images/item/origin/02e3e7828145d6f29be5d482b0bd4400.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ロマンティック","洗練"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"深い味わいに、心ほどける一杯。ベルガモットとラベンダー香るダージリン紅茶。","source":"https://www.jtea.shop/items/40324011","music":"My Funny Valentine / Richard Rodgers （Inspired by Frank Sinatra )","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩","食事・お菓子"],"ingredients":"ダージリン紅茶(インド)、ベルガモット、ラベンダー、ローズマリー","subtitleEn":"Darjeeling Black Tea with Bergamot & Lavender"},{"id":"24173007","title":"Over the Rainbow（オーバーザレインボー）","subtitle":"ベルガモットとミント香る緑茶アールグレイ","url":"https://www.jtea.shop/items/24173007","image":"https://baseec-img-mng.akamaized.net/images/item/origin/83f0df3d63dca47ecaab3e87c30383e4.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽"],"moods":["軽やか","ノスタルジック"],"tastes":["柑橘","爽やか","甘やか"],"reason":"雨上がりの、光の架け橋。ベルガモットとミント香る緑茶アールグレイ。","source":"https://www.jtea.shop/items/24173007","music":"Over the Rainbow / Judy Garland （From the movie \"The Wizard of Oz\"）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["リフレッシュ"],"ingredients":"緑茶（宮崎県）、ペパーミント（エジプト）、柿の葉（島根県）、ローズマリー（アルバニア）、ベルガモットピール（イタリア）","subtitleEn":"Green Tea Earl Grey with Bergamot & Mint"},{"id":"75521748","title":"Blue Giant（ブルージャイアント）","subtitle":"レモングラスと果実を重ねた和紅茶","url":"https://www.jtea.shop/items/75521748","image":"https://baseec-img-mng.akamaized.net/images/item/origin/761a0f1b1b7430610c6fd1bee067893d.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["フュージョン／現代ジャズ","ポップス／映画音楽"],"moods":["情熱的","軽やか"],"tastes":["柑橘","フルーティー","爽やか","甘やか"],"reason":"清澄な線が、まっすぐに。レモングラスと果実を重ねた和紅茶。","source":"https://www.jtea.shop/items/75521748","music":"Blue Giant / Hiromi Uehara (Inspired by Hiromi Uehara,Shun Ishikawa,)","confidence":"medium","metadataSources":["https://bluegiant-movie.jp/news/37/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","リフレッシュ"],"ingredients":"紅茶（宮崎県）、レモングラス、アップルピース、バタフライピー、ローズマリー","subtitleEn":"Japanese Black Tea with Lemongrass & Fruit"},{"id":"52979590","title":"Sunrise（サンライズ）","subtitle":"アップルとカモミール香る白茶","url":"https://www.jtea.shop/items/52979590","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d4d70e05bfecbe1a3f4b75f7e8ecedad.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ポップス／映画音楽"],"moods":["おだやか","軽やか"],"tastes":["フローラル","柑橘","フルーティー"],"reason":"朝の光が、ふわりと立ちのぼる。アップルとカモミール香る白茶。","source":"https://www.jtea.shop/items/52979590","music":"Sunrise / Nora Jones （Inspired by Nora Jones)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩"],"ingredients":"アップルピース（ハンガリー）、カモミール（エジプト）、白牡丹（中国）、ローズヒップ（チリ）","subtitleEn":"White Tea with Apple & Chamomile"},{"id":"74878130","title":"Old Folks（オールド・フォークス）","subtitle":"豊かなコクと深い余韻の中国紅茶","url":"https://www.jtea.shop/items/74878130","image":"https://baseec-img-mng.akamaized.net/images/item/origin/793bee7e0fb621ffdfed2e07aa9aee78.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["甘やか","深いコク"],"reason":"深い余韻が、ゆっくりと息をつく。豊かなコクと深い余韻の中国紅茶。","source":"https://www.jtea.shop/items/74878130","music":"Old Folks / Willard Robinson","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"紅茶（中国）","subtitleEn":"Rich, Deep Chinese Black Tea Blend"},{"id":"24172856","title":"Fly Me to the Moon（フライ・ミー・トゥ・ザ・ムーン）","subtitle":"ジャスミンと花々が香る紅茶","url":"https://www.jtea.shop/items/24172856","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a68ace3945adf67523d6925d61de879b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ロマンティック","華やか"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"月への憧れ、夢見るブレンド。ジャスミンと花々が香る紅茶。","source":"https://www.jtea.shop/items/24172856","music":"Fly Me to the Moon / Bart Howard （Inspired by Nicki Parrott）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"緑茶、紅茶、ジャスミン、ローズペタル、マリーゴールド、オレンジピール","subtitleEn":"Black Tea with Jasmine & Flowers"},{"id":"74876705","title":"Blue Moon（ブルームーン）","subtitle":"ゆずとミント香る釜炒り緑茶","url":"https://www.jtea.shop/items/74876705","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6ae2c88dce7d00b1ca06cac7aa302192.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","洗練"],"tastes":["柑橘","爽やか","甘やか"],"reason":"静けさが、青く滲む。ゆずとミント香る釜炒り緑茶。","source":"https://www.jtea.shop/items/74876705","music":"Blue Moon / Richard Rodgers & Lorenz Hart (Inspired by Julie London)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"釜炒り緑茶（宮崎県）、ローズマリー（アルバニア）、ゆずピール（徳島県）、スペアミント（エジプト）、バタフライピー（ラオス）","subtitleEn":"Pan-Fired Green Tea with Yuzu & Mint"},{"id":"40274439","title":"Take Five（テイクファイブ）","subtitle":"アッサムとダージリンのブレンド紅茶","url":"https://www.jtea.shop/items/40274439","image":"https://baseec-img-mng.akamaized.net/images/item/origin/361348169ade6d1954f046da8de8d44e.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["軽やか","洗練"],"tastes":["爽やか"],"reason":"休息のリズムが、心の中に流れる。アッサムとダージリンのブレンド紅茶。","source":"https://www.jtea.shop/items/40274439","music":"Take Five / Paul Desmond （Inspired by The Dave Brubeck Quartet)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"インド紅茶(アッサム、ダージリン)","subtitleEn":"Assam & Darjeeling Black Tea Blend"},{"id":"59618996","title":"Mona Lisa（モナリザ）","subtitle":"ローズと龍眼を重ねた白茶","url":"https://www.jtea.shop/items/59618996","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d666760216e790ffd3fae1e43aa466cd.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","柑橘","フルーティー","スパイス","爽やか","甘やか"],"reason":"微笑みが、漂う時間。ローズと龍眼を重ねた白茶。","source":"https://www.jtea.shop/items/59618996","music":"Mona Lisa /Jay Livingston & Ray Evans （Inspired by European Jazz Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夜","読書・休憩"],"ingredients":"白牡丹（中国）、ローズペタル（モロッコ）、龍眼（中国）、オレンジピール（タンザニア）、ジンジャー（ベトナム）","subtitleEn":"White Tea with Rose & Longan"},{"id":"82692283","title":"Cool Struttin’（クール・ストラッティン）","subtitle":"2種類のペッパーが香るスパイス紅茶","url":"https://www.jtea.shop/items/82692283","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a8eafd9ce1c98447a7f4dec08a8ea19c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","情熱的"],"tastes":["スパイス","爽やか"],"reason":"風が落ち着く、夜の歩幅。2種類のペッパーが香るスパイス紅茶。","source":"https://www.jtea.shop/items/82692283","music":"Cool Struttin’ / Sony Clark Inspired by Sony Clark)","confidence":"medium","metadataSources":["https://www.bluenote.com/artist/sonny-clark/"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"紅茶（インド）、ピンクペッパー、ブラックペッパー","subtitleEn":"Spiced Black Tea with Two Peppers"},{"id":"59618071","title":"Tennessee Waltz（テネシーワルツ）","subtitle":"ラベンダーとマジョラム香るほうじ茶","url":"https://www.jtea.shop/items/59618071","image":"https://baseec-img-mng.akamaized.net/images/item/origin/384ba16a1e04764228cfcf4595cb51ba.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ワルツ／クラシック"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","スパイス","甘やか","香ばしい"],"reason":"思い出に寄り添う、やさしい余韻。ラベンダーとマジョラム香るほうじ茶。","source":"https://www.jtea.shop/items/59618071","music":"Tennessee Waltz","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、ラベンダー（アルバニア）、マジョラム（エジプト）","subtitleEn":"Hojicha with Lavender & Marjoram"},{"id":"52979260","title":"Feeling Good（フィーリング・グッド）","subtitle":"カルダモンとジンジャー香るスパイス紅茶","url":"https://www.jtea.shop/items/52979260","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ca9b3c468a3e1c4967a770e5a06acf46.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ブルース／ソウル","ポップス／映画音楽"],"moods":["情熱的","洗練"],"tastes":["スパイス","甘やか"],"reason":"静かな強さを、胸に。カルダモンとジンジャー香るスパイス紅茶。","source":"https://www.jtea.shop/items/52979260","music":"Feeling Good / Anthony Newley & Leslie Bricusse （Inspired by Nina Simone)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩","リフレッシュ"],"ingredients":"紅茶（インド、ケニア）、カルダモン(グアテマラ)、ジンジャー(ベトナム)、クローブ(インドネシア)、シナモン(ベトナム)","subtitleEn":"Spiced Black Tea with Cardamom & Ginger"},{"id":"44794077","title":"Night and Day（ナイトアンドデイ）","subtitle":"ジャスミンと黒文字が香る緑茶","url":"https://www.jtea.shop/items/44794077","image":"https://baseec-img-mng.akamaized.net/images/item/origin/2951a3187dcb5cdc4ac2fe0d506c857e.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","華やか"],"tastes":["フローラル","柑橘"],"reason":"光と影、交わる時間。ジャスミンと黒文字が香る緑茶。","source":"https://www.jtea.shop/items/44794077","music":"Night and Day / Cole Porter （Inspired by Katharine McPhee)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"ジャスミン茶特級（中国）、黒文字（島根県）、オレンジピール（タンザニア）","subtitleEn":"Green Tea with Jasmine & Kuromoji"},{"id":"79776077","title":"Namaskaram（ナマスカラム）","subtitle":"シナモンとカルダモン香るスパイスティー","url":"https://www.jtea.shop/items/79776077","image":"https://baseec-img-mng.akamaized.net/images/item/origin/7e70481737d624be904a77773fa4195e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["おだやか","洗練"],"tastes":["スパイス","甘やか"],"reason":"朝の息づかいが、やわらかく立ちのぼる。シナモンとカルダモン香るスパイスティー。","source":"https://www.jtea.shop/items/79776077","music":"Namaskaram / Nick Walters （Inspired by Nick Walters)","confidence":"medium","metadataSources":["https://nick-walters.bandcamp.com/album/padm-sana"],"caffeine":"ノンカフェイン","occasions":["朝・午前"],"ingredients":"ジンジャー（ベトナム）、バニラビーンズ（パプアニューギニア）、 シナモン（スリランカ）、カルダモン（グアテマラ）、ステビア（パラグアイ）","subtitleEn":"Spiced Tea with Cinnamon & Cardamom"},{"id":"114262076","title":"Breezin’（ブリージン）","subtitle":"エルダーフラワーと柑橘香るハーブティー","url":"https://www.jtea.shop/items/114262076","image":"https://baseec-img-mng.akamaized.net/images/item/origin/340d2f36f73d7619e4c43e28d1f80dbe.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["軽やか","おだやか"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"風がそっと通り抜ける夕暮れ。エルダーフラワーと柑橘香るハーブティー。","source":"https://www.jtea.shop/items/114262076","music":"Breezin’ / Bobby Womack （Inspired by George Benson)","confidence":"medium","metadataSources":["https://www.grammy.com/news/list-celebrating-the-influence-of-jazz-in-hip-hop-samples/"],"caffeine":"ノンカフェイン","occasions":["夕暮れ","読書・休憩"],"ingredients":"エルダーフラワー、レモンバーベナ、レモングラス、オレンジピール、ラベンダー","subtitleEn":"Herbal Tea with Elderflower & Citrus"},{"id":"74877433","title":"Stardust（スターダスト）","subtitle":"エルダーフラワーとベルガモット香るグリーンルイボスティー","url":"https://www.jtea.shop/items/74877433","image":"https://baseec-img-mng.akamaized.net/images/item/origin/55bd72179b4f375e23b0f4b7a382d8f7.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ロマンティック","ノスタルジック"],"tastes":["フローラル","柑橘","フルーティー","爽やか"],"reason":"琥珀にきらめく、余韻の時間。エルダーフラワーとベルガモット香るグリーンルイボスティー。","source":"https://www.jtea.shop/items/74877433","music":"Stardust / Hoagy Carmichael & Mitchell Parish （Inspired by Samara Joy)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜"],"ingredients":"グリーンルイボス（南アフリカ）、エルダーフラワー（ルーマニア）、ベルガモットピール（イタリア）","subtitleEn":"Green Rooibos with Elderflower & Bergamot"},{"id":"74855104","title":"Lotus Blossom（ロータス・ブロッサム）","subtitle":"蓮の花が香る和紅茶と緑茶","url":"https://www.jtea.shop/items/74855104","image":"https://baseec-img-mng.akamaized.net/images/item/origin/9f355ffabedfd70dd9aff972a7bf9ae0.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["おだやか","華やか"],"tastes":["フローラル","甘やか"],"reason":"静寂の朝、蓮の香りがふわり。蓮の花が香る和紅茶と緑茶。","source":"https://www.jtea.shop/items/74855104","music":"Lotus Blossom / Kenny Dorham （Inspired by Kenny Dorham)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","読書・休憩"],"ingredients":"紅茶（宮崎県、熊本県）、緑茶（ベトナム）","subtitleEn":"Japanese Black & Green Tea with Lotus"},{"id":"59618953","title":"What A Wonderful World（この素晴らしき世界）","subtitle":"カモミール香るまろやかなほうじ茶","url":"https://www.jtea.shop/items/59618953","image":"https://baseec-img-mng.akamaized.net/images/item/origin/074acb02557a55449224e092ae5e4c98.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["おだやか","ノスタルジック"],"tastes":["フローラル","甘やか","香ばしい"],"reason":"柔らかく、まぁるい味わいの一杯。カモミール香るまろやかなほうじ茶。","source":"https://www.jtea.shop/items/59618953","music":"What A Wonderful World （ジャズの名スタンダードとして世界中で愛されるナンバー）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、ジャーマンカモミール（エジプト）","subtitleEn":"Mellow Hojicha with Chamomile"},{"id":"82692352","title":"Caravan（キャラバン）","subtitle":"花とスパイスが香る白茶","url":"https://www.jtea.shop/items/82692352","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c8a2c093d1d2f9cc48882df02fd38eed.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ボサノヴァ／ラテン"],"moods":["情熱的","華やか"],"tastes":["フローラル","フルーティー","スパイス"],"reason":"風が砂を運び、星が瞬く夜の帳。花とスパイスが香る白茶。","source":"https://www.jtea.shop/items/82692352","music":"Caravan/ Duke Ellington & Juan Tizol （Inspired by Akane Nakajima)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"白牡丹（中国）、シナモン、ピンクペッパー、マリーゴールド、ハイビスカス","subtitleEn":"White Tea with Flowers & Spices"},{"id":"52982196","title":"Dolphin Dance（ドルフィン・ダンス）","subtitle":"黒文字とミント香るハーブティー","url":"https://www.jtea.shop/items/52982196","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3deba578b8dda9d35105c6c68fed75c4.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["おだやか","洗練"],"tastes":["フルーティー","爽やか"],"reason":"深い夜、波間の香りが漂う。黒文字とミント香るハーブティー。","source":"https://www.jtea.shop/items/52982196","music":"Dolphin Dance / Herbie Hancock （Inspired by Ahmad Jamal Trio)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜","読書・休憩"],"ingredients":"ストロベリーリーフ（ブルガリア）、ジュニパーベリー（ブルガリア）、 バタフライピー（ラオス）、黒文字（島根県）、スペアミント（エジプト）","subtitleEn":"Herbal Tea with Kuromoji & Mint"},{"id":"40323964","title":"Blue Train（ブルー・トレイン）","subtitle":"黒豆とハトムギの香ばしいほうじ茶","url":"https://www.jtea.shop/items/40323964","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b19ab4069e610c3b0f41715ebd9e06eb.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1100,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","軽やか"],"tastes":["柑橘","甘やか","香ばしい"],"reason":"昼と夜の間を走り抜ける、やさしい時間。黒豆とハトムギの香ばしいほうじ茶。","source":"https://www.jtea.shop/items/40323964","music":"Blue Train / John Coltrane （Inspired by John Coltrane)","confidence":"medium","metadataSources":["https://www.johncoltrane.com/biography/"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"ほうじ茶、ハトムギ、黒豆、レモンバーム","subtitleEn":"Roasted Green Tea with Black Soybean & Job’s Tears"},{"id":"59617030","title":"Moonlight Serenade（ムーンライトセレナーデ）","subtitle":"バニラとラベンダー香るアッサム紅茶","url":"https://www.jtea.shop/items/59617030","image":"https://baseec-img-mng.akamaized.net/images/item/origin/9c4fffe62b9c9ea9f0d2aa9341adbb6d.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","甘やか"],"reason":"月夜に香る、深い静けさ。バニラとラベンダー香るアッサム紅茶。","source":"https://www.jtea.shop/items/59617030","music":"Moonlight Serenade / Glenn Miller （Inspired by Lisa Ono)","confidence":"medium","metadataSources":["https://blogs.loc.gov/nls-music-notes/2018/03/immortal-swing-the-music-of-glenn-miller/"],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"紅茶（インド）、バニラビーンズ（パプアニューギニア）、ラベンダー（アルバニア）","subtitleEn":"Assam Black Tea with Vanilla & Lavender"},{"id":"59619007","title":"Lady Bird（レディバード）","subtitle":"華やかな香りの烏龍茶＆紅茶","url":"https://www.jtea.shop/items/59619007","image":"https://baseec-img-mng.akamaized.net/images/item/origin/69955ec18d4596a075ebb54a980648e6.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["軽やか","洗練"],"tastes":["深いコク"],"reason":"都会の空気が香る、軽やかな一杯。華やかな香りの烏龍茶＆紅茶。","source":"https://www.jtea.shop/items/59619007","music":"Lady Bird / Ted Dameron （Inspired by Chet Baker)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"青茶（中国）、紅茶（インド／中国）","subtitleEn":"Aromatic Oolong & Black Tea"},{"id":"59618968","title":"As Time Goes By（時のたつまま）","subtitle":"2種類のミント香るほうじ茶","url":"https://www.jtea.shop/items/59618968","image":"https://baseec-img-mng.akamaized.net/images/item/origin/db6cbd394ced54d88485f0acf5fad225.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["爽やか","甘やか","香ばしい"],"reason":"移ろう時間を、やさしく抱きしめる。2種類のミント香るほうじ茶。","source":"https://www.jtea.shop/items/59618968","music":"As Time Goes By / Herman Hupfeld （Inspired by Viktoria Tolstoy,Liro Rantala)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、スペアミント（エジプト）、ペパーミント（エジプト）","subtitleEn":"Hojicha with Two Mints"},{"id":"59618983","title":"Que Sera, Sera（ケセラセラ）","subtitle":"柑橘とハーブが香る白茶","url":"https://www.jtea.shop/items/59618983","image":"https://baseec-img-mng.akamaized.net/images/item/origin/cdc5e19c4b441c7bcb42c59d9eb52440.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2000,"soldOut":false,"genres":["ポップス／映画音楽","ワルツ／クラシック"],"moods":["軽やか","ノスタルジック"],"tastes":["柑橘","爽やか"],"reason":"柑橘と風が、やさしく流れる。柑橘とハーブが香る白茶。","source":"https://www.jtea.shop/items/59618983","music":"Que Sera, Sera / Jay Livingston （Inspired by Malene Mortensen)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"白牡丹（中国）、ベルガモットピール（イタリア）、オレンジピール（タンザニア）、レモンバーム（オーストリア）、レモングラス（エジプト）","subtitleEn":"White Tea with Citrus & Herbs"},{"id":"44795718","title":"If I’m Lucky（イフアイムラッキー）","subtitle":"ミントと花々が香る青いハーブティー","url":"https://www.jtea.shop/items/44795718","image":"https://baseec-img-mng.akamaized.net/images/item/origin/8b5f63126ae61aeb899abb64e23706c8.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","軽やか"],"tastes":["フローラル","柑橘","爽やか"],"reason":"風を纏うような、清らかなひととき。ミントと花々が香る青いハーブティー。","source":"https://www.jtea.shop/items/44795718","music":"If I’m Lucky / Josef Myrow （Inspired by Stacey Kent)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["朝・午前","午後"],"ingredients":"バタフライピー（ラオス）、ペパーミント（エジプト）、 レモングラス（エジプト）、ラベンダー（アルバニア）、エルダーフラワー（ルーマニア）","subtitleEn":"Blue Herbal Tea with Mint & Flowers"},{"id":"24172715","title":"Smile（スマイル）","subtitle":"花と果実の甘酸っぱいハーブティー","url":"https://www.jtea.shop/items/24172715","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b362283314e01bec3b25d8b06123631c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["軽やか","ノスタルジック"],"tastes":["フローラル","柑橘","フルーティー","甘やか"],"reason":"軽やかな香りが、笑顔を呼ぶ。花と果実の甘酸っぱいハーブティー。","source":"https://www.jtea.shop/items/24172715","music":"Smile / Charles Chaplin （Inspired by Madeleine Peyroux)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"ローズヒップ（チリ）、ストロベリーリーフ（ブルガリア）、 ハイビスカス（エジプト）、ローズペタル（モロッコ）、オレンジピール（タンザニア）","subtitleEn":"Sweet-Tart Herbal Tea with Flowers & Fruit"},{"id":"24172792","title":"Good Morning（グッドモーニング）","subtitle":"ミントとローズマリー香る紅茶","url":"https://www.jtea.shop/items/24172792","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a678d4ced6a2ee383bd11072ff19af2a.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽"],"moods":["軽やか","華やか"],"tastes":["フローラル","柑橘","爽やか"],"reason":"朝の光を、ゆっくりと。ミントとローズマリー香る紅茶。","source":"https://www.jtea.shop/items/24172792","music":"Good Morning / Nacio Herb Brown （Inspired by Kei Kobayashi)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩","リフレッシュ"],"ingredients":"紅茶（インド）、ペパーミント（エジプト）、ローズマリー（アルバニア）、オレンジピール（タンザニア）、ラベンダー（アルバニア）","subtitleEn":"Black Tea with Mint & Rosemary"},{"id":"82692388","title":"True Blue（トゥルー・ブルー）","subtitle":"岡山産黒豆とハトムギのブレンドティー","url":"https://www.jtea.shop/items/82692388","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6ebae4ae5619d9596d2a26060f2e9a83.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","軽やか"],"tastes":["柑橘","爽やか","香ばしい"],"reason":"香りが巡り、静かな時間を紡ぐ。岡山産黒豆とハトムギのブレンドティー。","source":"https://www.jtea.shop/items/82692388","music":"True Blue / Tina Brooks （Inspired by Tina Brooks)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","食事・お菓子"],"ingredients":"黒豆（岡山県）、ハトムギ、ダンデライオン、レモングラス、バタフライピー","subtitleEn":"Black Soybean & Job’s Tears Blend from Okayama"},{"id":"59618976","title":"Yesterdays（イエスタデイズ）","subtitle":"ミント香る深蒸し緑茶","url":"https://www.jtea.shop/items/59618976","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0bb76912094f0491cf15b333307eb168.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ノスタルジック","洗練"],"tastes":["爽やか"],"reason":"風が、ふたたび通り抜けるように。ミント香る深蒸し緑茶。","source":"https://www.jtea.shop/items/59618976","music":"Yesterdays / Jerome Kern （Inspired by Jimmy Raney)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後"],"ingredients":"緑茶（静岡県）、ペパーミント（エジプト）、スペアミント（エジプト）","subtitleEn":"Deep-Steamed Green Tea with Mint"},{"id":"44788992","title":"Triste（トリスチ）","subtitle":"ミントとベルガモット香るルイボスティー","url":"https://www.jtea.shop/items/44788992","image":"https://baseec-img-mng.akamaized.net/images/item/origin/7d236547558d216d3def9b13402350b8.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","おだやか"],"tastes":["柑橘","爽やか"],"reason":"涼やかな風に、思いがそっと寄り添う。ミントとベルガモット香るルイボスティー。","source":"https://www.jtea.shop/items/44788992","music":"Triste / Antonio Carlos Jobim （Inspired by JAZZPARADISE)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ"],"ingredients":"ルイボス（南アフリカ）、ペパーミント（エジプト）、 ベルガモットピール（イタリア）","subtitleEn":"Rooibos Tea with Mint & Bergamot"},{"id":"44457426","title":"Vishnja（ヴィシュニャ）","subtitle":"果実を思わせる芳醇なブレンド烏龍茶","url":"https://www.jtea.shop/items/44457426","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d503b52878a42b9cd907ac32a3d9a59e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2100,"soldOut":false,"genres":[],"moods":["ノスタルジック","おだやか"],"tastes":["フルーティー","甘やか","深いコク"],"reason":"深い余韻が、静かな午後を飾る。果実を思わせる芳醇なブレンド烏龍茶。","source":"https://www.jtea.shop/items/44457426","music":"Vishnja / Traditional, author unknown （Inspired by Elina Duni)","confidence":"unclassified","metadataSources":["https://ecmrecords.com/product/partir-elina-duni/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"烏龍茶（台湾・中国）","subtitleEn":"Rich Oolong with Fruit-Like Notes"},{"id":"59616980","title":"Giant Steps（ジャイアント・ステップス）","subtitle":"コク深い3産地のブレンド紅茶","url":"https://www.jtea.shop/items/59616980","image":"https://baseec-img-mng.akamaized.net/images/item/origin/96f3388c1a562db4127bd13d2a8bc8e9.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["甘やか","深いコク"],"reason":"軽やかな一歩がリズムになる。コク深い3産地のブレンド紅茶。","source":"https://www.jtea.shop/items/59616980","music":"Giant Steps / John Coltrane （Inspired by John Coltrane)","confidence":"medium","metadataSources":["https://www.johncoltrane.com/biography/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩","リフレッシュ"],"ingredients":"紅茶（スリランカ、インド、ケニア）","subtitleEn":"Rich Black Tea Blend from Three Origins"},{"id":"52979530","title":"Green Heart（グリーンハート）","subtitle":"カモミールとミントのハーブティー","url":"https://www.jtea.shop/items/52979530","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3e81a64b5380bf507e8872bb960b6480.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["軽やか","おだやか"],"tastes":["フローラル","爽やか"],"reason":"みずみずしい風が、心を透き通らせる。カモミールとミントのハーブティー。","source":"https://www.jtea.shop/items/52979530","music":"Green Heart / Glimlip （Inspired by Glimlip, Yasper, Louk)","confidence":"medium","metadataSources":["https://glimlip.bandcamp.com/track/green-heart"],"caffeine":"ノンカフェイン","occasions":["午後","読書・休憩"],"ingredients":"カモミール（エジプト）、ペパーミント（エジプト）、 バタフライピー（ラオス）、マジョラム（エジプト）、ローズマリー（アルバニア）","subtitleEn":"Herbal Tea with Chamomile & Mint"},{"id":"44457202","title":"Peace（ピース）","subtitle":"シナモンと花々が香るほうじ茶","url":"https://www.jtea.shop/items/44457202","image":"https://baseec-img-mng.akamaized.net/images/item/origin/54a530a7062a0b55a6ba17e4bc0aa33c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","バラード"],"moods":["おだやか","洗練"],"tastes":["フローラル","フルーティー","スパイス","甘やか","香ばしい"],"reason":"風がそっと止まる、静かな午後。シナモンと花々が香るほうじ茶。","source":"https://www.jtea.shop/items/44457202","music":"Peace / Horace Silver （Inspired by Horace Silver)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、ローズヒップ（チリ）、リコリス（中国）、シナモン（スリランカ）、エルダーフラワー（ルーマニア）","subtitleEn":"Hojicha with Cinnamon & Flowers"},{"id":"52979642","title":"Cleopatra’s Dream（クレオパトラの夢）","subtitle":"ローズとカルダモン香るスパイス紅茶","url":"https://www.jtea.shop/items/52979642","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6400308d5aa5b85157859df699e6eb62.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","華やか"],"tastes":["フローラル","スパイス","甘やか","深いコク"],"reason":"気高さと神秘が、静けさを誘う。ローズとカルダモン香るスパイス紅茶。","source":"https://www.jtea.shop/items/52979642","music":"Cleopatra’s Dream / Bud Powell （Inspired by Hank Jones,The Great JAZZ Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（スリランカ）、カルダモン（グアテマラ）、ローズペタル（モロッコ）、シナモン（スリランカ）、ジンジャースライス（ベトナム）","subtitleEn":"Spiced Black Tea with Rose & Cardamom"},{"id":"52982159","title":"Tenderly（テンダリー）","subtitle":"ローズとローズマリー香る紅茶","url":"https://www.jtea.shop/items/52982159","image":"https://baseec-img-mng.akamaized.net/images/item/origin/da8a7a64e4c6534063ad90b18e7bfd4b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル"],"reason":"優しく、やわらかに心がほどける。ローズとローズマリー香る紅茶。","source":"https://www.jtea.shop/items/52982159","music":"Tenderly / Walter Gross （Inspired by Salena Jones)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（ケニア）、ローズペタル（モロッコ）、ローズマリー（アルバニア）","subtitleEn":"Black Tea with Rose & Rosemary"},{"id":"110183372","title":"Smoke Rings（スモーク・リングス）","subtitle":"バニラとクローブ香る紅茶＆烏龍茶","url":"https://www.jtea.shop/items/110183372","image":"https://baseec-img-mng.akamaized.net/images/item/origin/476ddff58702f28ec0eaf07348dd8037.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ノスタルジック","洗練"],"tastes":["スパイス","甘やか","深いコク"],"reason":"煙の輪が、空気に溶けるように。バニラとクローブ香る紅茶＆烏龍茶。","source":"https://www.jtea.shop/items/110183372","music":"Smoke Rings （1932年に発表され、スウィング時代のビッグバンドでも親しまれた一曲）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（台湾）、烏龍茶（中国）、バニラビーンズ（パプアニューギニア）、クローブ","subtitleEn":"Black & Oolong Tea with Vanilla & Clove"},{"id":"82692347","title":"Night in Tunisia（チュニジアの夜）","subtitle":"ココナッツとミント香る白茶","url":"https://www.jtea.shop/items/82692347","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3a34f5736d312bc446eaa8e62f9fcb9f.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ボサノヴァ／ラテン"],"moods":["情熱的","洗練"],"tastes":["爽やか","甘やか"],"reason":"砂漠の夜風が、静かに香る。ココナッツとミント香る白茶。","source":"https://www.jtea.shop/items/82692347","music":"Night in Tunisia / Dizzy Gillespie & Frank Paparelli （Inspired by Dizzy Gillespie )","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"白牡丹（中国）、ココナッツ、ペパーミント、スペアミント、バタフライピー","subtitleEn":"White Tea with Coconut & Mint"},{"id":"44793002","title":"Tea for Two（ティー・フォー・トゥー）","subtitle":"ジャスミンとカルダモン香る緑茶","url":"https://www.jtea.shop/items/44793002","image":"https://baseec-img-mng.akamaized.net/images/item/origin/37920e68de1dc1f4ec2ac3efd6580d9f.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","柑橘","スパイス","爽やか"],"reason":"ふたりだけの時間を、静かに。ジャスミンとカルダモン香る緑茶。","source":"https://www.jtea.shop/items/44793002","music":"Tea for Two / Vincent Youmans （Inspired by Sarah McKenzie)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","食事・お菓子"],"ingredients":"ジャスミン茶（中国）、緑茶(宮崎県)、カルダモン、レモングラス(エジプト)","subtitleEn":"Green Tea with Jasmine & Cardamom"},{"id":"82692368","title":"Take Off（テイクオフ）","subtitle":"カカオとココナッツ香るプーアル茶","url":"https://www.jtea.shop/items/82692368","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b4f792c07ebdbbf8b1fa8fefb1af1248.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["甘やか","深いコク"],"reason":"風を受けて、香りが羽ばたく。カカオとココナッツ香るプーアル茶。","source":"https://www.jtea.shop/items/82692368","music":"Take Off / Miles Davis （Inspired by Miles Davis Quartet)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","夜"],"ingredients":"プーアル茶（中国）、カカオニブ、ココナッツ","subtitleEn":"Pu-erh Tea with Cacao & Coconut"},{"id":"40323593","title":"In The Mood（イン・ザ・ムード）","subtitle":"ネパールと中国のブレンド紅茶","url":"https://www.jtea.shop/items/40323593","image":"https://baseec-img-mng.akamaized.net/images/item/origin/1870ef6f40073adf3470f67c32d22452.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","軽やか"],"tastes":["深いコク"],"reason":"華やかなリズムが、香りの波となる。ネパールと中国のブレンド紅茶。","source":"https://www.jtea.shop/items/40323593","music":"In The Mood / Glenn Miller （Inspired by Glenn Miller)","confidence":"medium","metadataSources":["https://blogs.loc.gov/nls-music-notes/2018/03/immortal-swing-the-music-of-glenn-miller/"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（ネパール、中国）","subtitleEn":"Nepalese & Chinese Black Tea Blend"},{"id":"52979468","title":"The Shadow of Your Smile（イソシギ）","subtitle":"ジンジャーとミント香る紅茶","url":"https://www.jtea.shop/items/52979468","image":"https://baseec-img-mng.akamaized.net/images/item/origin/632dba3db3b4503b0f91a5b48c5a8d1b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["スパイス","爽やか","甘やか"],"reason":"すっきりとした風が、香りを運ぶ。ジンジャーとミント香る紅茶。","source":"https://www.jtea.shop/items/52979468","music":"The Shadow of Your Smile / Johnny Mandel （Inspired by Helen Merrill)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（ケニア）、ジンジャー（ベトナム）、ペパーミント（エジプト）","subtitleEn":"Black Tea with Ginger & Mint"},{"id":"52979541","title":"Skylark（スカイラーク）","subtitle":"柑橘とカルダモン香るハーブティー","url":"https://www.jtea.shop/items/52979541","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3dfa796c3f81bade266ee39efe05b876.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","華やか"],"tastes":["柑橘","スパイス","爽やか"],"reason":"ひばりが舞う、その一瞬を。柑橘とカルダモン香るハーブティー。","source":"https://www.jtea.shop/items/52979541","music":"Skylark / Hoagy Carmichael （Inspired by Chet Baker,Philip Catherine)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","読書・休憩"],"ingredients":"レモングラス（エジプト）、レモンバーム（オーストリア）、 バタフライピー（ラオス）、レモンバーベナ（トルコ）、カルダモン（グアテマラ）","subtitleEn":"Herbal Tea with Citrus & Cardamom"},{"id":"44789442","title":"Cloudy Morning（クラウディモーニング）","subtitle":"ローズとヒース香るグリーンルイボスティー","url":"https://www.jtea.shop/items/44789442","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0bbfa06da49693ee301ed293b622ae05.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","軽やか"],"tastes":["フローラル","甘やか"],"reason":"朝の空がゆっくり晴れていくように。ローズとヒース香るグリーンルイボスティー。","source":"https://www.jtea.shop/items/44789442","music":"Cloudy Morning / Marvin Fisher （Inspired by Diana Panton)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["朝・午前"],"ingredients":"グリーンルイボス（南アフリカ）、ローズペタル（モロッコ）、ヒース（ポーランド）","subtitleEn":"Green Rooibos with Rose & Heather"},{"id":"44794217","title":"Desperado（デスペラード）","subtitle":"ジンジャー香るブレンド紅茶","url":"https://www.jtea.shop/items/44794217","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ffd72d65e1e5a40ccd1708f7f05e6b93.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["スパイス","爽やか","甘やか"],"reason":"黄昏の風が、香りを運ぶ。ジンジャー香るブレンド紅茶。","source":"https://www.jtea.shop/items/44794217","music":"Desperado / Glenn Frey / Don Henley （Inspired by Diana Krall)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（ケニア、インド）、ジンジャースライス（ベトナム）","subtitleEn":"Black Tea Blend with Ginger"},{"id":"23677307","title":"Garota de Ipanema（イパネマの娘）","subtitle":"カモミールとミント香る紅茶","url":"https://www.jtea.shop/items/23677307","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ca4e00fddb465bc801f1cda7d0a6cc6a.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","華やか"],"tastes":["フローラル","スパイス","爽やか","甘やか"],"reason":"太陽が海を照らすように、香りがふんわりと。カモミールとミント香る紅茶。","source":"https://www.jtea.shop/items/23677307","music":"Garota de Ipanema / Jobim Antonio Carlos （Inspired by Hellen Merrill)","confidence":"medium","metadataSources":["https://store.ververecords.com/products/stan-getz-joao-gilberto-getz-gilberto-essential-vinyl-series-lp"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"紅茶（ケニア）、カモミール（エジプト）、 ペパーミント（エジプト）、リコリス（中国）、ジンジャー（ベトナム）","subtitleEn":"Black Tea with Chamomile & Mint"},{"id":"52982144","title":"Confirmation（コンファメーション）","subtitle":"ローズマリーとミント香る紅茶","url":"https://www.jtea.shop/items/52982144","image":"https://baseec-img-mng.akamaized.net/images/item/origin/2e8411d84cf8ad8443c76b0b76ba09af.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1100,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["柑橘","爽やか"],"reason":"澄んだリズムが、香りに溶ける。ローズマリーとミント香る紅茶。","source":"https://www.jtea.shop/items/52982144","music":"Confirmation / Charlie Parker （Inspired by Charlie Parker)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（インド）、レモングラス（エジプト）、 ローズマリー（アルバニア）、ペパーミント（エジプト）","subtitleEn":"Black Tea with Rosemary & Mint"},{"id":"52979521","title":"Day By Day（デイバイデイ）","subtitle":"ローズヒップとハイビスカスの甘酸っぱい緑茶","url":"https://www.jtea.shop/items/52979521","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ea79cdd527eb9af00ad4dd41ffbcab51.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ボサノヴァ／ラテン"],"moods":["軽やか","おだやか"],"tastes":["フルーティー","爽やか","甘やか"],"reason":"ひと口ごとに、やさしい時間が流れる。ローズヒップとハイビスカスの甘酸っぱい緑茶。","source":"https://www.jtea.shop/items/52979521","music":"Day By Day / Axel Stordahl & Paul Weston （Inspired by Astrud Gilberto)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"緑茶（鹿児島）、ローズヒップ（チリ）、ハイビスカス（エジプト）","subtitleEn":"Sweet-Tart Green Tea with Rosehip & Hibiscus"},{"id":"79775304","title":"Up Above My Head（アップ・アバブ・マイ・ヘッド）","subtitle":"ゆずとベルガモット香る紅茶","url":"https://www.jtea.shop/items/79775304","image":"https://baseec-img-mng.akamaized.net/images/item/origin/4420f72159f0cab046ef0dd0c8a60aac.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ブルース／ソウル"],"moods":["情熱的","軽やか"],"tastes":["フローラル","柑橘","深いコク"],"reason":"柑橘と香りが、静かな陽だまりへと導く。ゆずとベルガモット香る紅茶。","source":"https://www.jtea.shop/items/79775304","music":"Up Above My Head / Sister Rosetta Tharpe (Inspired by Jazzmen Horn)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（中国）、ゆずピール（徳島県）、ベルガモットピール（イタリア）","subtitleEn":"Black Tea with Yuzu & Bergamot"},{"id":"52982134","title":"The Quota（ザ・クォータ）","subtitle":"ミントとクローブ香る紅茶","url":"https://www.jtea.shop/items/52982134","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a10cab421f1684b87f5b8ca4ab4c75b8.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","おだやか"],"tastes":["スパイス","爽やか"],"reason":"深い余韻が、そっと香り立つ。ミントとクローブ香る紅茶。","source":"https://www.jtea.shop/items/52982134","music":"The Quota / Jimmy Heath （Inspired by Red Garland)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"紅茶（インド）、ペパーミント（エジプト）、クローブ（インドネシア）","subtitleEn":"Black Tea with Mint & Clove"},{"id":"82692385","title":"Fuego（フュエゴ）","subtitle":"ジュニパーベリー香るかぶせ茶","url":"https://www.jtea.shop/items/82692385","image":"https://baseec-img-mng.akamaized.net/images/item/origin/88df5f81e420f148fdf000ac9041f362.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["フルーティー","爽やか","甘やか"],"reason":"煌めく風のように、香りが走る。ジュニパーベリー香るかぶせ茶。","source":"https://www.jtea.shop/items/82692385","music":"Fuego / Donald Byrd （Inspired by Donald Byrd)","confidence":"medium","metadataSources":["https://www.bluenote.com/artist/donald-byrd/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"かぶせ緑茶、ジュニパーベリー","subtitleEn":"Shaded Green Tea with Juniper Berry"},{"id":"79928745","title":"Cherokee（チェロキー）","subtitle":"バニラとベルガモット香るアッサム紅茶","url":"https://www.jtea.shop/items/79928745","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d7f818591aa9f0107395d164afca5ab7.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["柑橘","爽やか","甘やか"],"reason":"軽やかなリズムが、香りに溶けて。バニラとベルガモット香るアッサム紅茶。","source":"https://www.jtea.shop/items/79928745","music":"Cherokee / Ray Noble （Inspired by Bud Powell)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（インド）、バニラビーンズ（パプアニューギニア）、ベルガモットピール（イタリア）","subtitleEn":"Assam Black Tea with Vanilla & Bergamot"},{"id":"40323927","title":"Moon River（ムーンリバー）","subtitle":"マジョラムとジンジャー香るハーブティー","url":"https://www.jtea.shop/items/40323927","image":"https://baseec-img-mng.akamaized.net/images/item/origin/272085bd0ed7eadfa4a4b2ccd72be173.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ポップス／映画音楽","バラード","ワルツ／クラシック"],"moods":["おだやか","ロマンティック"],"tastes":["柑橘","スパイス","甘やか"],"reason":"月の光が、こころの川を渡る。マジョラムとジンジャー香るハーブティー。","source":"https://www.jtea.shop/items/40323927","music":"Moon River （映画『ティファニーで朝食を』の主題歌として世界的に愛される名曲／作曲：Henry Mancini、作詞：Johnny Mercer） （Inspired by Nikki Yanofsky)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜","読書・休憩"],"ingredients":"マジョラム、ジンジャー、レモンバーベナ","subtitleEn":"Herbal Tea with Marjoram & Ginger"},{"id":"52982107","title":"So Long（ソー・ロング）","subtitle":"柑橘とカルダモン香る紅茶","url":"https://www.jtea.shop/items/52982107","image":"https://baseec-img-mng.akamaized.net/images/item/origin/fad8af0bbf4853d6c625355a987a7117.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","軽やか"],"tastes":["柑橘","スパイス","爽やか","甘やか"],"reason":"柑橘の風が、気持ちをすっと整える。柑橘とカルダモン香る紅茶。","source":"https://www.jtea.shop/items/52982107","music":"So Long / Walter Donaldson （Inspired by Zoot Sims)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","リフレッシュ"],"ingredients":"紅茶（中国）、レモンバーム（オーストリア）、 オレンジピール（タンザニア）、レモングラス（エジプト）、カルダモン（グアテマラ）","subtitleEn":"Black Tea with Citrus & Cardamom"},{"id":"40323724","title":"Cheek to Cheek（チーク・トゥ・チーク）","subtitle":"カモミールとローズヒップのハーブティー","url":"https://www.jtea.shop/items/40323724","image":"https://baseec-img-mng.akamaized.net/images/item/origin/1d8409f69ed3b174ed54d93930fabe43.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽"],"moods":["華やか","軽やか"],"tastes":["フローラル","フルーティー","甘やか"],"reason":"幸せな気配が、ふわりと漂う。カモミールとローズヒップのハーブティー。","source":"https://www.jtea.shop/items/40323724","music":"Cheek to Cheek / Irving Berlin （Inspired by Aoi Teshima)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"カモミール（エジプト）、ローズヒップ（チリ）","subtitleEn":"Herbal Tea with Chamomile & Rosehip"},{"id":"74851140","title":"Polka Dots and Moonbeams（ポルカ・ドッツ・アンド・ムーンビームス）","subtitle":"ミントとカカオ香る紅茶","url":"https://www.jtea.shop/items/74851140","image":"https://baseec-img-mng.akamaized.net/images/item/origin/54e50ba5b4d40f9fdc46c3254192214f.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["爽やか","甘やか","深いコク"],"reason":"月明かりの夜に、淡いときめきを。ミントとカカオ香る紅茶。","source":"https://www.jtea.shop/items/74851140","music":"Polka Dots and Moonbeams / Jimmy Van Heusen （Inspired by Chet Baker)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（中国）、カカオニブ（ペルー）、スペアミント（エジプト）、ペパーミント（エジプト）、バニラビーンズ（パプアニューギニア）","subtitleEn":"Black Tea with Mint & Cacao"},{"id":"74877111","title":"All of Me（オールオブミー）","subtitle":"黒豆とカモミールを重ねた和紅茶","url":"https://www.jtea.shop/items/74877111","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ac813ed257c1a8a67e880100a65ab957.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["軽やか","華やか"],"tastes":["フローラル","スパイス","甘やか","香ばしい"],"reason":"やさしさが、そっと香り立つ。黒豆とカモミールを重ねた和紅茶。","source":"https://www.jtea.shop/items/74877111","music":"All of Me / Gerald Marks & Seymour Simons （Inspired by Ella Fitzgerald)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"黒豆（北海道）、紅茶（宮崎県）、カモミール（エジプト）、 マリーゴールド（エジプト）、アニス（エジプト）","subtitleEn":"Japanese Black Tea with Black Soybean & Chamomile"},{"id":"79776926","title":"Speak Low（スピーク・ロウ）","subtitle":"杜仲葉とスパイスを重ねたほうじ茶","url":"https://www.jtea.shop/items/79776926","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d0bb1bbe01a478cc0b2fbed478e9f2a5.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","洗練"],"tastes":["スパイス","香ばしい"],"reason":"静かな風が、暮らしの音を整える。杜仲葉とスパイスを重ねたほうじ茶。","source":"https://www.jtea.shop/items/79776926","music":"Speak Low / Kurt Weill （Inspired by Sarah Vaughan)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、杜仲葉（長野県）、カルダモン（グアテマラ）、シナモン（スリランカ）、桑の葉（島根県）","subtitleEn":"Hojicha with Eucommia Leaf & Spices"},{"id":"79776354","title":"Bird Of Beauty（バード・オブ・ビューティー）","subtitle":"カモミールと柑橘香るハーブティー","url":"https://www.jtea.shop/items/79776354","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ff3c1acc2637c94ae952a63ddfeaa790.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["ブルース／ソウル","ボサノヴァ／ラテン"],"moods":["軽やか","華やか"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"風に乗って、香りがそっと羽ばたく。カモミールと柑橘香るハーブティー。","source":"https://www.jtea.shop/items/79776354","music":"Bird Of Beauty / Stevie Wonder （Inspired by Kurena Isghikawa)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"カモミール（エジプト）、レモンバーベナ（トルコ）、 レモングラス（エジプト）、マリーゴールド（エジプト）、ラベンダー（アルバニア）","subtitleEn":"Herbal Tea with Chamomile & Citrus"},{"id":"79776769","title":"Unforgettable（アンフォゲッタブル）","subtitle":"カカオとスパイス香るほうじ茶","url":"https://www.jtea.shop/items/79776769","image":"https://baseec-img-mng.akamaized.net/images/item/origin/5a099d7ed2dd9938da4a2765fbe16492.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ロマンティック","ノスタルジック"],"tastes":["スパイス","甘やか","香ばしい","深いコク"],"reason":"忘れられない夜の香りが、ふわりと漂う。カカオとスパイス香るほうじ茶。","source":"https://www.jtea.shop/items/79776769","music":"Unforgettable / Irving Gordon （Inspired by Natalie Cole,Nat King Cole)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、カカオニブ（ペルー）、 ジンジャー（ベトナム）、ピンクペッパー（マダガスカル）、 クローブ（インドネシア）","subtitleEn":"Hojicha with Cacao & Spices"},{"id":"59616950","title":"Lullaby Of Birdland（バードランドの子守唄）","subtitle":"オレンジとカカオ香るアッサム紅茶","url":"https://www.jtea.shop/items/59616950","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a7e812a5fc32d0a8b968164b786e86a3.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","華やか"],"tastes":["柑橘","甘やか","深いコク"],"reason":"夜の気配をやさしく包む、深いひととき。オレンジとカカオ香るアッサム紅茶。","source":"https://www.jtea.shop/items/59616950","music":"Lullaby Of Birdland / George Shearing （Inspired by Janet Seidel)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（インド）、オレンジピール（タンザニア）、 カカオニブ（ペルー）、ステビア（パラグアイ）","subtitleEn":"Assam Black Tea with Orange & Cacao"},{"id":"44787818","title":"Agua de Beber（アグア・ヂ・ベベール）","subtitle":"ジャスミンとローズが香る緑茶","url":"https://www.jtea.shop/items/44787818","image":"https://baseec-img-mng.akamaized.net/images/item/origin/f4a4c96a0410b67772d404dce1328621.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2300,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["おだやか","華やか"],"tastes":["フローラル","甘やか"],"reason":"茉莉と薔薇の香りが、ゆったりと漂う。ジャスミンとローズが香る緑茶。","source":"https://www.jtea.shop/items/44787818","music":"Agua de Beber / Antonio Carlos Jobim （Inspired by Astrud Gilberto)","confidence":"medium","metadataSources":["https://store.ververecords.com/collections/astrud-gilberto/products/great-women-of-song-astrud-gilberto-digital-album"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"茉莉龍珠（中国）、ローズペタル（モロッコ）","subtitleEn":"Green Tea with Jasmine & Rose"},{"id":"74857203","title":"Don’t Know Why（ドント・ノー・ホワイ）","subtitle":"ミントとスパイス香る釜炒り緑茶","url":"https://www.jtea.shop/items/74857203","image":"https://baseec-img-mng.akamaized.net/images/item/origin/98cfde8720a712f2e86e95b833d82464.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["おだやか","軽やか"],"tastes":["スパイス","爽やか","甘やか"],"reason":"ふっと心が軽くなる、香りの旅へ。ミントとスパイス香る釜炒り緑茶。","source":"https://www.jtea.shop/items/74857203","music":"Don’t Know Why / Jesse Harris （Inspired by Norah Jones)","confidence":"medium","metadataSources":["https://www.grammy.com/news/phony-ppl-norah-jones-dont-know-why-cover-performance-video-reimagined/"],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"釜炒り緑茶（宮崎県）、スペアミント（エジプト）、 ジンジャー（ベトナム）、シナモン（スリランカ）、アニス（エジプト）","subtitleEn":"Pan-Fired Green Tea with Mint & Spices"},{"id":"163140757","title":"Nature Boy（ネイチャーボーイ）","subtitle":"蓮花緑茶とゆずを重ねたブレンドティー","url":"https://www.jtea.shop/items/163140757","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3969f5402b65f7cd0e9dbed8377245ae.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","洗練"],"tastes":["フローラル","柑橘"],"reason":"森の静けさに、光。蓮花緑茶とゆずを重ねたブレンドティー。","source":"https://www.jtea.shop/items/163140757","music":"Nature Boy / Eden Ahbez （Inspired by Katharine McPhee)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"紅茶（インド）、蓮花緑茶（ベトナム）、ゆずピール（徳島県）、小豆（北海道）、黒いちじくの葉（岡山県）","subtitleEn":"Lotus Green Tea Blend with Yuzu"},{"id":"82022835","title":"Moanin’（モーニン）","subtitle":"軽やかな味わいのセイロン紅茶","url":"https://www.jtea.shop/items/82022835","image":"https://baseec-img-mng.akamaized.net/images/item/origin/68654d92367a248df152afe43f9838ea.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ブルース／ソウル"],"moods":["情熱的","軽やか"],"tastes":["爽やか"],"reason":"朝の気配が、やさしく立ち上る。軽やかな味わいのセイロン紅茶。","source":"https://www.jtea.shop/items/82022835","music":"Moanin’ / Bobby Timmons （Inspired by Art Blakey & The Jazz Messengers)","confidence":"medium","metadataSources":["https://shop.bluenote.com/products/moanin-blue-note-essentials-vinyl-lp?currency=USD"],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩"],"ingredients":"紅茶（スリランカ）","subtitleEn":"Light Ceylon Black Tea"},{"id":"82692373","title":"Mosaic（モザイク）","subtitle":"キャラウェイとミント香るプーアル茶","url":"https://www.jtea.shop/items/82692373","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6dea946423ff52e7f5c474441e4f0154.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","洗練"],"tastes":["スパイス","爽やか","甘やか","深いコク"],"reason":"風が色を紡いで、香りが溶ける。キャラウェイとミント香るプーアル茶。","source":"https://www.jtea.shop/items/82692373","music":"/ Art Blakey & The Jazz Messengers （Inspired by Art Blakey & The Jazz Messengers)","confidence":"medium","metadataSources":["https://www.bluenote.com/art-blakey-at-100/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"プーアル茶（中国）、キャラウェイ、ペパーミント","subtitleEn":"Pu-erh Tea with Caraway & Mint"},{"id":"82692335","title":"Valse Hot（ヴァルス・ホット）","subtitle":"アップルとハイビスカスを重ねた和紅茶","url":"https://www.jtea.shop/items/82692335","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a60444dda1273aef7ebb347c1b0f4de2.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ワルツ／クラシック"],"moods":["軽やか","華やか"],"tastes":["柑橘","フルーティー","スパイス","爽やか","甘やか"],"reason":"夕暮れの風に、軽やかなリズムを。アップルとハイビスカスを重ねた和紅茶。","source":"https://www.jtea.shop/items/82692335","music":"Valse Hot / Sonny Rollins （Inspired by Tommy Flanagan Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"紅茶（宮崎県）、ハイビスカス、レモングラス、アップルピース、ジンジャー","subtitleEn":"Japanese Black Tea with Apple & Hibiscus"},{"id":"82692337","title":"Let’s Fall in Love（レッツ・フォール・イン・ラブ）","subtitle":"パイナップルとミント香る鉄観音烏龍茶","url":"https://www.jtea.shop/items/82692337","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d11eda21186f2e5337128886a4ba0304.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ロマンティック","軽やか"],"tastes":["フルーティー","爽やか","甘やか"],"reason":"恋のはじまりが、香りに溶ける。パイナップルとミント香る鉄観音烏龍茶。","source":"https://www.jtea.shop/items/82692337","music":"Let’s Fall in Love / Harold Arlen （Inspired by Ann Hampton Callaway)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"鉄観音（中国）、ドライパイナップル、ペパーミント","subtitleEn":"Tieguanyin Oolong with Pineapple & Mint"},{"id":"82692426","title":"Just Squeeze Me（ジャスト・スクイーズ・ミー）","subtitle":"アップルとシナモン香るルイボスティー","url":"https://www.jtea.shop/items/82692426","image":"https://baseec-img-mng.akamaized.net/images/item/origin/66b50692a846950015a61691f006a983.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["軽やか","華やか"],"tastes":["フローラル","フルーティー","スパイス","爽やか","甘やか"],"reason":"ほんのひと押しで、香りがふわりと。アップルとシナモン香るルイボスティー。","source":"https://www.jtea.shop/items/82692426","music":"Just Squeeze Me / Duke Ellington （Inspired by Kristin Berardi)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、アップルピース、ペパーミント、カモミール、シナモン","subtitleEn":"Rooibos Tea with Apple & Cinnamon"},{"id":"82692360","title":"Sleepless Night（スリープレス・ナイト）","subtitle":"果実とスパイスを重ねた白茶","url":"https://www.jtea.shop/items/82692360","image":"https://baseec-img-mng.akamaized.net/images/item/origin/342b77e3f9895d5d9dc51e802a683c71.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1700,"soldOut":false,"genres":["ポップス／映画音楽"],"moods":["おだやか","ロマンティック"],"tastes":["フルーティー","スパイス"],"reason":"夜を纏う、軽やかな香り。果実とスパイスを重ねた白茶。","source":"https://www.jtea.shop/items/82692360","music":"Sleepless Night / Norah Jones （Inspired by Norah Jones)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"白牡丹（中国）、カルダモン、キャラウェイ、ハイビスカス、アップルピース、バタフライピー","subtitleEn":"White Tea with Fruit & Spices"},{"id":"82766147","title":"Round Midnight（ラウンド・ミッドナイト）","subtitle":"熊本和紅茶とネパール紅茶のブレンド","url":"https://www.jtea.shop/items/82766147","image":"https://baseec-img-mng.akamaized.net/images/item/origin/fbcc202625bf857ce49735c317d06867.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2800,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","バラード"],"moods":["おだやか","洗練"],"tastes":["深いコク"],"reason":"真夜中の静けさを、丁寧に。熊本和紅茶とネパール紅茶のブレンド。","source":"https://www.jtea.shop/items/82766147","music":"’Round Midnight / Thelonious Monk （Inspired by Thelonious Monk)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（熊本県、ネパール）","subtitleEn":"Kumamoto & Nepalese Black Tea Blend"},{"id":"82024035","title":"Lush Life（ラッシュライフ）","subtitle":"カカオとバニラ香るルイボスティー","url":"https://www.jtea.shop/items/82024035","image":"https://baseec-img-mng.akamaized.net/images/item/origin/35ac0a98653dfe106c3706fad9e061f5.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["洗練","ノスタルジック"],"tastes":["フルーティー","甘やか","深いコク"],"reason":"穏やかな日々を、深い香りとともに。カカオとバニラ香るルイボスティー。","source":"https://www.jtea.shop/items/82024035","music":"Lush Life / Billy Strayhorn （Inspired by Bobby Timmons)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、カカオニブ、アップルピース、リコリス、バニラビーンズ","subtitleEn":"Rooibos Tea with Cacao & Vanilla"},{"id":"79775619","title":"Cyberspace Love（サイバースペースラブ）","subtitle":"ベルガモットとヒース香る緑茶","url":"https://www.jtea.shop/items/79775619","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c42dd113c153ac7ce2db4e6779a15110.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["フュージョン／現代ジャズ","ブルース／ソウル"],"moods":["軽やか","洗練"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"風にのせて、未来の記憶がふっと香る。ベルガモットとヒース香る緑茶。","source":"https://www.jtea.shop/items/79775619","music":"Cyberspace Love/ WONK （Inspired by WONK)","confidence":"medium","metadataSources":["https://www.tunecore.co.jp/artists/wonk?lang=en"],"caffeine":"カフェインを含む","occasions":["朝・午前","午後"],"ingredients":"緑茶（宮崎県、ベトナム）、ヒース（フランス）、ベルガモットピール（イタリア）","subtitleEn":"Green Tea with Bergamot & Heather"},{"id":"82692417","title":"Charade（シャレード）","subtitle":"バニラとベルガモット香るルイボスティー","url":"https://www.jtea.shop/items/82692417","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d111948d548b1316310aef6765278b5b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["ポップス／映画音楽","ワルツ／クラシック"],"moods":["ノスタルジック","おだやか"],"tastes":["柑橘","爽やか","甘やか"],"reason":"甘くほろ苦い記憶が、香りに溶ける。バニラとベルガモット香るルイボスティー。","source":"https://www.jtea.shop/items/82692417","music":"Charade / Henry Mancini (Inspired by Karen Aoki)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夕暮れ","夜","読書・休憩","食事・お菓子"],"ingredients":"ルイボスティー（南アフリカ）、バニラビーンズ、ベルガモットピール","subtitleEn":"Rooibos Tea with Vanilla & Bergamot"},{"id":"82692401","title":"Honeysuckle Rose（ハニーサックルローズ）","subtitle":"レモングラスとハイビスカスのハーブティー","url":"https://www.jtea.shop/items/82692401","image":"https://baseec-img-mng.akamaized.net/images/item/origin/92d72f32283492cb0e471f8959202ed2.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["軽やか","華やか"],"tastes":["柑橘","フルーティー","爽やか","甘やか"],"reason":"甘酸っぱい光が、そっと広がる。レモングラスとハイビスカスのハーブティー。","source":"https://www.jtea.shop/items/82692401","music":"Honeysuckle Rose / Fats Waller （Inspired by akiko)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"レモングラス（エジプト）、ハイビスカス、ステビア","subtitleEn":"Herbal Tea with Lemongrass & Hibiscus"},{"id":"82692381","title":"Morning Star（モーニングスター）","subtitle":"バニラ香るまろやかなかぶせ茶","url":"https://www.jtea.shop/items/82692381","image":"https://baseec-img-mng.akamaized.net/images/item/origin/bf71ce381be84539df4f9e13b2c52342.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":[],"moods":["おだやか","軽やか"],"tastes":["甘やか"],"reason":"朝露に光る、最初のひかり。バニラ香るまろやかなかぶせ茶。","source":"https://www.jtea.shop/items/82692381","music":"Morning Star / （Inspired by Nikki Yanofsky)","confidence":"unclassified","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩"],"ingredients":"かぶせ茶、バニラビーンズ","subtitleEn":"Mellow Shaded Green Tea with Vanilla"},{"id":"82692438","title":"Sway（スウェイ）","subtitle":"バナナとカカオ香るルイボスティー","url":"https://www.jtea.shop/items/82692438","image":"https://baseec-img-mng.akamaized.net/images/item/origin/790bbec664139e77f62c524890a0e62e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","華やか"],"tastes":["フルーティー","スパイス","甘やか","深いコク"],"reason":"甘いリズムが、風のように漂う。バナナとカカオ香るルイボスティー。","source":"https://www.jtea.shop/items/82692438","music":"Sway （1954年に英語詞が付けられ、ディーン・マーティンなどによって歌われたスタンダード。ラテンの香りを宿す名曲です。） （Inspired by Peter Cincotti)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、カカオニブ、ドライバナナ、 ダンデライオン、アップルピース、ピンクペッパー","subtitleEn":"Rooibos Tea with Banana & Cacao"},{"id":"125165637","title":"Time After Time（タイムアフタータイム）","subtitle":"バニラ香る紅茶＆ほうじ茶","url":"https://www.jtea.shop/items/125165637","image":"https://static.thebase.in/img/shop/no_image.png","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["甘やか","香ばしい","深いコク"],"reason":"記憶に寄り添い、香りがゆるやかにほどける。バニラ香る紅茶＆ほうじ茶。","source":"https://www.jtea.shop/items/125165637","music":"Time After Time / Jule Styne (Inspired by John Coltrane)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"紅茶（スリランカ、インド）、焙じ茶、バニラビーンズ、カモミール、フェヌグリーク","subtitleEn":"Black Tea & Hojicha with Vanilla"},{"id":"82085631","title":"Poor Butterfly（プア・バタフライ）","subtitle":"カモミールとゆず香るダージリン紅茶","url":"https://www.jtea.shop/items/82085631","image":"https://baseec-img-mng.akamaized.net/images/item/origin/299506ad54cc0f252530798d56cf7090.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","柑橘","甘やか"],"reason":"夕暮れの空を、そっと漂う。カモミールとゆず香るダージリン紅茶。","source":"https://www.jtea.shop/items/82085631","music":"Poor Butterfly / Raymond Hubbell （Inspired by Sarah Vaughan's)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"紅茶（インド）、カモミール、ゆずピール","subtitleEn":"Darjeeling Black Tea with Chamomile & Yuzu"},{"id":"82692408","title":"Looking Up（ルッキング・アップ）","subtitle":"ローズと果実のフルーツティー","url":"https://www.jtea.shop/items/82692408","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a2ad45e05476142e440bd32b48c1aba3.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["情熱的","軽やか"],"tastes":["フローラル","フルーティー","甘やか"],"reason":"空を見上げる、その瞬間に。ローズと果実のフルーツティー。","source":"https://www.jtea.shop/items/82692408","music":"Looking Up / Michel Petrucciani （Inspired by Michel Petrucciani )","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"ローズペタル（モロッコ）、アップルピース、 ドライパイナップル、ドライいちご、ハイビスカス、ステビア","subtitleEn":"Fruit Tea with Rose & Fruit"},{"id":"82692412","title":"My Way（マイウェイ）","subtitle":"倉敷産オリーブと黒豆のハーブティー","url":"https://www.jtea.shop/items/82692412","image":"https://baseec-img-mng.akamaized.net/images/item/origin/8db8c0ec044a11c1f01be7cd735f9ccb.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["情熱的","ノスタルジック"],"tastes":["柑橘","フルーティー","爽やか","香ばしい"],"reason":"想いを静かに歩む、澄んだ一杯。倉敷産オリーブと黒豆のハーブティー。","source":"https://www.jtea.shop/items/82692412","music":"My Way / Claude Fran?ois & Jacques Revaux （1969年にフランク・シナトラが歌い、多くのアーティストに歌い継がれる名曲。自分自身の歩みを思わせる深い旋律に寄り添ったブレンドです。）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"オリーブの葉（岡山県倉敷市）、レモングラス、 ベルガモットピール、黒豆、ストロベリーリーフ","subtitleEn":"Herbal Tea with Kurashiki Olive & Black Soybean"},{"id":"80836909","title":"Alfie（アルフィー）","subtitle":"ジンジャーとハーブ香る熟成茶＆烏龍茶","url":"https://www.jtea.shop/items/80836909","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b0f3b97898b7243eee1fe7e9314e4742.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["おだやか","洗練"],"tastes":["柑橘","スパイス","爽やか","甘やか","深いコク"],"reason":"朝の光がそっと目を覚ますように。ジンジャーとハーブ香る熟成茶＆烏龍茶。","source":"https://www.jtea.shop/items/80836909","music":"Alfie / Burt Bacharach （Inspired by Fujii Kaze)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前"],"ingredients":"普洱茶（中国）、烏龍茶（中国）、レモングラス（エジプト）、 ジンジャー（ベトナム）、レモンバーム（オーストリア）","subtitleEn":"Aged Tea & Oolong with Ginger & Herbs"},{"id":"24173054","title":"Greensleeves（グリーンスリーブス）","subtitle":"ラベンダーとカモミール香るグリーンルイボスティー","url":"https://www.jtea.shop/items/24173054","image":"https://baseec-img-mng.akamaized.net/images/item/origin/678479afb0ed6b2812e93632e4f00666.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ワルツ／クラシック"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","フルーティー","甘やか"],"reason":"古き旋律が、やさしい香りと溶け合う。ラベンダーとカモミール香るグリーンルイボスティー。","source":"https://www.jtea.shop/items/24173054","music":"Greensleeves （イングランドの民謡として長く親しまれ、どこか懐かしい情感を湛える旋律）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜","読書・休憩"],"ingredients":"グリーンルイボス（南アフリカ）、ラベンダー（アルバニア）、 カモミール（エジプト）、ストロベリーリーフ（ブルガリア）、 ラズベリーリーフ（アルバニア）","subtitleEn":"Green Rooibos with Lavender & Chamomile"},{"id":"59619044","title":"Waltz for Debby（ワルツ・フォー・デビー）","subtitle":"花々が香る台湾烏龍茶","url":"https://www.jtea.shop/items/59619044","image":"https://baseec-img-mng.akamaized.net/images/item/origin/cba576620fd6d58684ad6138bf777773.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ワルツ／クラシック"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル"],"reason":"ゆったりと、心がほどける夜へ。花々が香る台湾烏龍茶。","source":"https://www.jtea.shop/items/59619044","music":"Waltz for Debby","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"青茶（台湾）、リンデン（ブルガリア）、ローズペタル（モロッコ）、マリーゴールド（エジプト）、ラベンダー（アルバニア）","subtitleEn":"Taiwanese Oolong with Flowers"}];
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const music = '/categories/6778147';
  const explore = '/categories/6778139';
  const fallbackURL = explore+'?tea-finder=1';
  let finderURL = fallbackURL;
  const finderName = '音楽・好みから探す';
  const finderEnglish = 'Tea Finder';
  const q = (s,p=document) => p.querySelector(s);
  const all = (s,p=document) => Array.from(p.querySelectorAll(s));
  const el = (tag,cls,txt) => {const n=document.createElement(tag); if(cls)n.className=cls; if(txt!=null)n.textContent=txt; return n;};
  const unique = a => [...new Set(a.filter(Boolean))];
  const tags = (x,k) => Array.isArray(x[k]) ? unique(x[k].filter(v=>typeof v==='string'&&v.trim())) : (typeof x[k]==='string'&&x[k].trim() ? [x[k]] : []);
  const valid = DATA.filter(x => /^\d+$/.test(String(x.id)) && x.title && /^https:\/\/www\.jtea\.shop\/items\/\d+\/?$/.test(x.url));
  const teas = valid.filter(x=>!x.soldOut);
  const groups = [
    {key:'moods',ja:'曲の雰囲気',en:'Mood'},
    {key:'genres',ja:'音楽のスタイル',en:'Style'},
    {key:'tastes',ja:'お茶の香り・味わい',en:'Flavour'},
    {key:'caffeine',ja:'カフェイン',en:'Caffeine'},
    {key:'occasions',ja:'飲むシーン',en:'Occasion'}
  ];
  const english = {
    'おだやか':'Calm','軽やか':'Light','華やか':'Vibrant','ロマンティック':'Romantic','情熱的':'Passionate','洗練':'Refined','ノスタルジック':'Nostalgic',
    'スウィング／ジャズ・スタンダード':'Swing / Standards','バラード':'Ballads','ポップス／映画音楽':'Pop / Film','ビバップ／モダン・ジャズ':'Bebop / Modern Jazz','ボサノヴァ／ラテン':'Bossa Nova / Latin','ワルツ／クラシック':'Waltz / Classical','フュージョン／現代ジャズ':'Fusion / Contemporary','ブルース／ソウル':'Blues / Soul',
    'フローラル':'Floral','柑橘':'Citrus','フルーティー':'Fruity','スパイス':'Spiced','爽やか':'Refreshing','甘やか':'Sweet Notes','香ばしい':'Toasty','深いコク':'Rich',
    'カフェインを含む':'Contains Caffeine','ノンカフェイン':'Caffeine-Free',
    '朝・午前':'Morning','午後':'Afternoon','夕暮れ':'Dusk','夜':'Evening','読書・休憩':'Reading / Relaxing','食事・お菓子':'Food / Sweets','リフレッシュ':'Refresh'
  };
  function nativeFinderPath(){
    for(const a of all('.categoryNav a[href*="/categories/"],#appsItemCategoryTag a[href*="/categories/"],ul.ChildCategories a[href*="/categories/"]')){
      if(a.closest('.jt-finder-nav,.jt-finder-category'))continue;
      const label=(a.getAttribute('aria-label')||a.textContent).replace(/\s+/g,'');
      if(/^(?:TeaFinder[｜|/]?)?音楽・好みから探す$/i.test(label)||label==='TeaFinder'){
        const href=a.getAttribute('href')||'';const m=href.match(/(?:https:\/\/www\.jtea\.shop)?(\/categories\/\d+)\/?$/);
        if(m && m[1]!==music && m[1]!==explore)return m[1];
      }
    }
    return null;
  }
  function isDedicated(){return (path===explore && /(?:^|[?&])tea-finder=1(?:&|$)/.test(location.search||'')) || (finderURL!==fallbackURL && path===finderURL);}
  const css = `
/* Existing shop's shared typography, colours, dividers and black textured CTA. */
.jt-finder,.jt-finder-teaser,.jt-finder-related{box-sizing:border-box;width:100%;max-width:100%;margin:36px auto;padding:32px 0;color:var(--jt-polish-ink);background:transparent;border:0;text-align:center;font-family:var(--jt-polish-serif)!important;scroll-margin-top:115px;min-width:0}
.jt-finder *,.jt-finder-teaser *,.jt-finder-related *{box-sizing:border-box}
.jt-finder-teaser,.jt-finder-related{border-top:1px solid rgba(128,104,49,.28);border-bottom:1px solid rgba(128,104,49,.28)}
.jt-finder .jt-polish-heading,.jt-finder-teaser .jt-polish-heading,.jt-finder-related .jt-polish-heading{margin:0 0 17px!important}
.jt-finder-intro{font:400 14px/1.75 var(--jt-polish-serif)!important;color:var(--jt-polish-ink)!important;margin:0 auto 18px!important;max-width:40em;text-align:center}
.jt-finder-intro .jt-finder-en{display:block;margin:4px 0 0;font:400 12px/1.5 var(--jt-polish-serif);color:var(--jt-polish-muted)}
.jt-finder-link,.jt-finder-more{display:inline-flex!important;flex-direction:column;align-items:center;justify-content:center;padding:12px 24px!important;min-height:44px;max-width:100%;font-family:var(--jt-polish-serif)!important;text-align:center;line-height:1.4!important}
.jt-finder-advanced{margin:15px 0 0;text-align:left;border-top:1px solid rgba(128,104,49,.28);padding-top:5px}
.jt-finder-advanced summary{cursor:pointer;color:var(--jt-polish-gold);font:400 13px/1.5 var(--jt-polish-serif)!important;min-height:44px;padding:9px 0;white-space:normal}
.jt-finder-advanced summary .jt-finder-en{font-size:11px;color:var(--jt-polish-muted);margin-left:8px}
.jt-finder-group{border:0;margin:17px 0 0;padding:0;text-align:left;min-width:0}
.jt-finder-group legend{font:400 14px/1.5 var(--jt-polish-serif)!important;letter-spacing:.035em;color:var(--jt-polish-ink);padding:0 0 8px}
.jt-finder-group legend small{margin-left:8px;color:var(--jt-polish-gold);font:400 11px/1.4 var(--jt-polish-serif)!important}
.jt-finder-chips{display:flex;flex-wrap:wrap;gap:7px}
.jt-finder-chip,.jt-finder-clear{appearance:none;display:inline-flex;flex-direction:column;justify-content:center;align-items:center;background:rgba(252,251,248,.68);color:var(--jt-polish-ink);border:1px solid rgba(128,104,49,.34);border-radius:3px;min-height:44px;min-width:0;max-width:100%;font:400 13px/1.4 var(--jt-polish-serif)!important;padding:8px 13px;cursor:pointer;text-align:center;white-space:normal;box-shadow:none}
.jt-finder-chip .jt-finder-en,.jt-finder-clear .jt-finder-en{display:block;font:400 11px/1.25 var(--jt-polish-serif)!important;color:var(--jt-polish-gold);margin:0 0 2px;white-space:normal}
.jt-finder-chip .jt-finder-ja,.jt-finder-clear .jt-finder-ja{display:block;font:400 13px/1.4 var(--jt-polish-serif)!important;white-space:normal;overflow-wrap:break-word}
.jt-finder-chip[aria-pressed=true]{color:#fffaf0;background:#141313 var(--jt-polish-texture) center/cover;border-color:var(--jt-polish-line)}
.jt-finder-chip[aria-pressed=true] .jt-finder-en{color:var(--jt-polish-gold-light)}
.jt-finder-chip:hover,.jt-finder-clear:hover{border-color:var(--jt-polish-gold)}
.jt-finder-clear:disabled{opacity:.5;cursor:default}
.jt-finder-chip:focus-visible,.jt-finder-clear:focus-visible,.jt-finder-more:focus-visible,.jt-finder-link:focus-visible,.jt-finder-card:focus-visible,.jt-finder-advanced summary:focus-visible{outline:2px solid var(--jt-polish-gold);outline-offset:3px}
.jt-finder-summary{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;margin:18px 0 15px;border-top:1px solid rgba(128,104,49,.28);color:var(--jt-polish-ink);font:400 13px/1.5 var(--jt-polish-serif)!important;text-align:left}
.jt-finder-summary [aria-live] .jt-finder-en{display:block;color:var(--jt-polish-muted);font-size:11px}
.jt-finder-clear{background:transparent;padding:6px 12px}
.jt-finder-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 16px;text-align:left;align-items:start}
.jt-finder-card{background:transparent;border:0;text-decoration:none!important;color:var(--jt-polish-ink)!important;display:flex!important;flex-direction:column;min-width:0;overflow:hidden;height:100%;padding:0!important;margin:0!important;line-height:1.5!important;font-family:var(--jt-polish-serif)!important}
.jt-finder-pic{width:100%;aspect-ratio:3/2;object-fit:cover;display:block;border-radius:4px;background:var(--jt-polish-paper);height:auto;max-width:100%;margin:0!important;transition:opacity .2s}
.jt-finder-info{padding:14px 0 0;display:flex;flex-direction:column;gap:0;min-width:0;text-align:left}
.jt-finder-name{display:block;font:500 20px/1.24 var(--jt-polish-serif)!important;letter-spacing:.015em;color:var(--jt-polish-ink);overflow-wrap:anywhere}
.jt-finder-kana{display:block;font:400 11.5px/1.45 'Noto Serif JP','Hiragino Mincho ProN','Yu Mincho',serif!important;color:#6b6155;margin-top:2px}
.jt-finder-music{font:400 11px/1.45 var(--jt-polish-serif);color:var(--jt-polish-muted);overflow-wrap:anywhere;margin-top:5px}
.jt-finder-subtitle{font:500 13px/1.55 'Noto Serif JP','Hiragino Mincho ProN','Yu Mincho',serif!important;overflow-wrap:anywhere;color:var(--jt-polish-ink);margin-top:8px}
.jt-finder-subtitle-en{font:italic 400 12.5px/1.42 var(--jt-polish-serif)!important;color:#806a35;margin-top:2px;overflow-wrap:anywhere}.jt-finder-reason .jt-finder-en{display:block;font-size:10px;color:var(--jt-polish-muted)}.jt-finder-reason{font:400 11px/1.55 var(--jt-polish-serif);color:var(--jt-polish-gold);overflow-wrap:anywhere;margin-top:6px}
.jt-finder-card:hover .jt-finder-pic{opacity:.88}
.jt-finder-more{margin:22px auto 0!important;min-width:160px;cursor:pointer}
.jt-finder-more[hidden]{display:none!important}
.jt-finder-note{font:400 11px/1.6 var(--jt-polish-serif)!important;color:var(--jt-polish-muted)!important;margin:16px auto 0!important;max-width:48em}
.jt-finder-note .jt-finder-en{display:block;font-size:10px;margin-top:4px}
.jt-finder-empty{grid-column:1/-1;padding:18px;text-align:center;color:var(--jt-polish-muted)}
.jt-finder-related .jt-finder-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.jt-finder-related .jt-finder-link{margin:16px auto 0}
.jt-finder-related .jt-finder-name{font-size:17px!important;font-weight:400!important;line-height:1.35!important}
.jt-finder-nav a.jt-v10-nav-pair>span{display:block}
@media(max-width:767px){.jt-finder,.jt-finder-teaser,.jt-finder-related{margin:24px auto;padding:24px 0;scroll-margin-top:100px}.jt-finder-intro{font-size:13px!important}.jt-finder-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 10px}.jt-finder-chips{gap:6px}.jt-finder-chip{padding:7px 9px}.jt-finder-chip .jt-finder-ja{font-size:12px!important}.jt-finder-chip .jt-finder-en{font-size:10px!important}.jt-finder-info{padding:10px 0 0}.jt-finder-name{font-size:16.5px!important}.jt-finder-kana{font-size:10.5px!important}.jt-finder-subtitle{font-size:12px!important;margin-top:6px}.jt-finder-subtitle-en{font-size:11.5px!important}.jt-finder-reason{font-size:11px}.jt-finder-related .jt-finder-grid{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-inline:contain;padding:0 1px 8px;gap:12px}.jt-finder-related .jt-finder-card{flex:0 0 47%;scroll-snap-align:start}.jt-finder-related .jt-finder-name{font-size:15px!important}.jt-finder-advanced summary .jt-finder-en{display:block;margin:2px 0 0 16px}}
/* A distinct view under Explore Teas. The native page title, breadcrumb,
   original product pages, global menus, footer and category pages remain in place. */
html.jt-finder-page #pagetopAnchor .mainArea-inner > #itemthumbs,
html.jt-finder-page #pagetopAnchor .mainArea-inner > #moreItems,
html.jt-finder-page #pagetopAnchor .mainArea-inner > #loading,
html.jt-finder-page #pagetopAnchor .mainArea-inner > ul.ChildCategories.bottom,
html.jt-finder-page #pagetopAnchor .categoryHeaderOn > ul.ChildCategories.upper,
html.jt-finder-page #pagetopAnchor .mainArea-inner > .noItemsMessage,
html.jt-finder-page #pagetopAnchor .mainArea-inner > .notfound{display:none!important}
html.jt-finder-page #category-header .category-title{text-align:center!important;color:#fffaf0!important}
html.jt-finder-page #category-header .breadcrumb{text-align:center!important;justify-content:center!important}
html.jt-finder-page #category-header .category-title .jt-finder-header-en{display:block;font:400 14px/1.3 var(--jt-polish-serif)!important;letter-spacing:.13em;color:var(--jt-polish-gold-light)!important;margin:0 0 5px}
html.jt-finder-page #category-header .category-title .jt-finder-header-ja{display:block;font-family:inherit!important;font-size:inherit!important;line-height:inherit!important;color:#fffaf0!important}
html.jt-finder-page #pagetopAnchor .jt-finder{margin:26px auto 34px!important;padding:8px 0 24px!important}
html.jt-finder-page .jt-finder-intro{font-size:15px!important;line-height:1.75!important;margin-bottom:24px!important}
html.jt-finder-page .jt-finder-intro .jt-finder-en{font-size:12px!important}
.jt-finder-group{margin:20px 0 0!important}
.jt-finder-group legend{font:400 16px/1.5 var(--jt-polish-serif)!important;padding-bottom:10px}
.jt-finder-group legend small{font-size:13px!important;margin-left:10px}
.jt-finder-chips{display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;gap:10px}
.jt-finder-chip{position:relative;flex:0 1 calc((100% - 30px)/4);width:calc((100% - 30px)/4);min-height:82px;padding:10px 24px 10px 16px!important;align-items:flex-start;justify-content:center;text-align:left;border:1px solid #c6b68d!important;background:#faf9f6;border-radius:2px;transition:background .2s,border-color .2s}
.jt-finder-chip .jt-finder-ja{font:500 14px/1.5 var(--jt-polish-serif)!important;letter-spacing:.015em}
.jt-finder-chip .jt-finder-en{font:400 13px/1.35 var(--jt-polish-serif)!important;letter-spacing:.025em;margin-bottom:1px}
.jt-finder-chip:hover{background:#eee9df;border-color:#9b8349!important}
.jt-finder-chip[aria-pressed=true]{color:#fffaf0!important;background:#141313 var(--jt-polish-texture) center/cover!important;border-color:#9b8349!important}
.jt-finder-chip[aria-pressed=true]::after{content:'✓';position:absolute;right:9px;top:50%;transform:translateY(-50%);font-size:15px;color:var(--jt-polish-gold-light)}
.jt-finder-subtitle{font-size:15px!important;line-height:1.6!important}
.jt-finder-kana{font-size:12px!important}
.jt-finder-summary{font-size:14px!important}
.jt-finder-advanced summary{font-size:14px!important}
.jt-finder-page-back{display:inline-block;font-family:var(--jt-polish-serif)!important;color:var(--jt-polish-gold)!important;text-align:center;font-size:14px!important;text-decoration:underline!important;text-underline-offset:4px;margin-top:20px}
.jt-finder-page-back .jt-finder-en{display:block;font-size:11px;margin-bottom:3px}
@media(max-width:767px){
html.jt-finder-page #category-header .category-title .jt-finder-header-en{font-size:11px!important}
html.jt-finder-page #pagetopAnchor .jt-finder{margin:18px auto 25px!important;padding:6px 0 22px!important}
html.jt-finder-page .jt-finder-intro{font-size:14px!important;margin-bottom:20px!important}
.jt-finder-group legend{font-size:15px!important;padding-bottom:8px}
.jt-finder-group legend small{font-size:12px!important}
.jt-finder-chips{gap:8px}
.jt-finder-chip{flex-basis:calc((100% - 8px)/2);width:calc((100% - 8px)/2);min-height:82px;padding:9px 20px 9px 12px!important}
.jt-finder-chip .jt-finder-ja{font-size:13px!important;line-height:1.45!important}
.jt-finder-chip .jt-finder-en{font-size:12px!important;line-height:1.3!important}
.jt-finder-subtitle{font-size:14px!important}.jt-finder-kana{font-size:11px!important}
.jt-finder-summary{font-size:13px!important}.jt-finder-advanced summary{font-size:13px!important}
}
@media(prefers-reduced-motion:reduce){.jt-finder *,.jt-finder-teaser *,.jt-finder-related *{scroll-behavior:auto!important;transition:none!important}}
`;
  function styles(){if(q('#jt-finder-style'))return;const s=el('style');s.id='jt-finder-style';s.textContent=css;document.head.append(s);}
  function pair(node,en,ja,enClass='jt-finder-en',jaClass='jt-finder-ja'){const e=el('span',enClass,en);e.lang='en';const j=el('span',jaClass,ja);j.lang='ja';node.append(e,j);return node;}
  function intro(node,en,ja,description,descEn){const h=pair(el('h2','jt-polish-heading'),en,ja,'jt-polish-en','jt-polish-jp');const p=el('p','jt-finder-intro',description);const e=el('span','jt-finder-en',descEn);e.lang='en';p.append(e);node.append(h,p);}
  function cta(ja,en,url){return pair(link('',url,'jt-finder-link jt-polish-cta'),en,ja,'jt-polish-en','jt-polish-jp');}
  function note(ja,en){const p=el('p','jt-finder-note',ja);const x=el('span','jt-finder-en',en);x.lang='en';p.append(x);return p;}
  function link(text,url,cls='jt-finder-link'){const a=el('a',cls,text);a.href=url;return a;}
  function card(item,reason){const a=link('',item.url,'jt-finder-card');const img=el('img','jt-finder-pic');if(/^https:\/\//.test(item.image||'')){img.src=item.image;img.loading='lazy';img.decoding='async';img.alt=item.title;img.width=360;img.height=240;a.append(img);}const body=el('div','jt-finder-info');const title=item.title.match(/^(.+?)\s*[（(]([^）)]+)[）)]$/);const name=el('span','jt-finder-name',title?title[1]:item.title);name.lang='en';body.append(name);if(title)body.append(el('span','jt-finder-kana',title[2]));body.append(el('span','jt-finder-subtitle',item.subtitle||''));if(item.subtitleEn){const e=el('span','jt-finder-subtitle-en',item.subtitleEn);e.lang='en';body.append(e);}if(item.music){const inspiration=item.music.match(/Inspired by\s+([^）)]+)/i);if(inspiration)body.append(el('span','jt-finder-music','Inspired by / 着想演奏：'+inspiration[1].trim().replace(/[,，]$/,'')));}if(reason){const r=el('span','jt-finder-reason',reason);const translated=reason.split(' · ').map(v=>english[v]).filter(Boolean).join(' · ');if(translated)r.append(el('span','jt-finder-en',translated));body.append(r);}a.append(body);return a;}
  function teaser(anchor){if(!anchor||q('.jt-finder-teaser'))return;const sec=el('section','jt-finder-teaser');intro(sec,'TEA FINDER','今の気分に響く一杯を。','曲の雰囲気、音楽のスタイル、香りや味わいからお茶を探してみませんか。','Find your tea by mood, musical style, aroma and flavour.');sec.append(cta('音楽・好みからお茶を探す','FIND YOUR TEA',finderURL));anchor.parentNode.insertBefore(sec,anchor);}
  function navPair(b){
    b.classList.remove('bi');b.classList.add('jt-v10-nav-pair');
    b.replaceChildren();pair(b,finderEnglish,finderName,'jt-v10-nav-en','jt-v10-nav-ja');
    b.setAttribute('aria-label',finderEnglish+' / '+finderName);b.dataset.jtV10Nav='1';
  }
  function addNav(){
    for(const a of all('a[href*="/categories/6778147"]')){
      if(a.hash||a.closest('.jt-finder,.jt-finder-teaser,.jt-finder-related'))continue;
      const li=a.closest('li');if(!li||!li.parentElement||!li.closest('.categoryNav,.mobileNav,.hc-offcanvas-nav,#appsItemCategoryTag'))continue;
      const ul=li.parentElement;const native=Array.from(ul.children).map(n=>q(':scope > a',n)).find(b=>b&&!b.closest('.jt-finder-nav')&&finderURL!==fallbackURL&&b.getAttribute('href')?.replace('https://www.jtea.shop','').replace(/\/$/,'')===finderURL);
      if(native){navPair(native);continue;}
      if(q(':scope > .jt-finder-nav',ul))continue;
      const n=el('li',(li.className||'')+' jt-finder-nav');const b=link('',finderURL,a.className||'');
      navPair(b);n.append(b);li.after(n);
    }
    for(const b of all('.jt-finder-nav>a')){b.href=finderURL;if(!q('.jt-v10-nav-en',b)||!q('.jt-v10-nav-ja',b))navPair(b);}
  }
  function categoryCards(){
    if(path!==explore||isDedicated())return;
    for(const list of all('ul.ChildCategories')){
      const original=Array.from(list.children).find(n=>q('a[href*="/categories/6778147"]',n));
      if(!original)continue;
      let a=finderURL!==fallbackURL?Array.from(list.children).map(n=>q(':scope > a',n)).find(b=>b&&b.getAttribute('href')?.replace('https://www.jtea.shop','').replace(/\/$/,'')===finderURL):null;
      if(!a){
        const existing=q(':scope > .jt-finder-category > a',list);if(existing){existing.href=finderURL;continue;}
        const li=el('li',original.className+' jt-finder-category');a=link('',finderURL);li.append(a);original.after(li);
      }
      a.replaceChildren();pair(a,finderEnglish,finderName,'jtea-subcat-en','jtea-subcat-jp');a.dataset.jtV8Category='1';a.dataset.jteaSubcat='true';a.setAttribute('aria-label',finderEnglish+' / '+finderName);
    }
  }
  function dedicatedHeader(){
    const header=q('#category-header');if(!header)return false;const title=q('.category-title',header),bread=q('.breadcrumb',header);
    if(!header||!title||!bread)return false;
    if(!title.querySelector('.jt-finder-header-ja')){
      title.replaceChildren();pair(title,finderEnglish.toUpperCase(),finderName,'jt-finder-header-en','jt-finder-header-ja');
      document.title=finderEnglish+'｜'+finderName+' | JAZZ & TEA｜Online Shop';
      let current=bread.lastElementChild;
      if(path===explore && current){current.replaceChildren(link('Explore Teas お茶を選ぶ',explore,'breadcrumb__link'));}
      else if(current){current.remove();}
      const leaf=el('li','breadcrumb__child');leaf.append(el('span','breadcrumb__notlink',finderEnglish+' '+finderName));bread.append(leaf);
    }
    return true;
  }
  function finder(){const anchor=q('#itemthumbs')||q('.mainArea-inner > .pagetitle');if(!anchor||q('#jtea-tea-finder')||!teas.length||!dedicatedHeader())return;
    const sec=el('section','jt-finder');sec.id='jtea-tea-finder';intro(sec,'DISCOVER YOUR TEA','今の気分に響く一杯を。','音楽の雰囲気と、お茶の個性。お好みの項目を選んで、一杯を見つけてください。','Discover a tea through music, mood, aroma and flavour.');
    const selected=Object.fromEntries(groups.map(g=>[g.key,null]));let limit=4;
    const buttons=[];const advanced=el('details','jt-finder-advanced');const advancedLabel=el('summary','','香り・味わい・カフェインなどで絞り込む');advancedLabel.append(el('span','jt-finder-en','More preferences'));advanced.append(advancedLabel);
    const counts=(key)=>{const m=new Map();for(const x of teas)for(const v of tags(x,key))m.set(v,(m.get(v)||0)+1);return [...m.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ja'));};
    for(const g of groups){const labels=counts(g.key);if(!labels.length)continue;const fs=el('fieldset','jt-finder-group');const legend=el('legend','',g.ja);legend.append(el('small','',g.en));fs.append(legend);const chips=el('div','jt-finder-chips');for(const [v] of labels){const b=pair(el('button','jt-finder-chip'),english[v]||'',v);b.dataset.tag=v;b.type='button';b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{selected[g.key]=selected[g.key]===v?null:v;limit=12;render();});buttons.push([b,g.key,v]);chips.append(b);}fs.append(chips);(['moods','genres'].includes(g.key)?sec:advanced).append(fs);}
    if(advanced.children.length>1)sec.append(advanced);
    const summary=el('div','jt-finder-summary');const count=el('span','');count.setAttribute('aria-live','polite');const reset=pair(el('button','jt-finder-clear'),'Clear','すべて解除');reset.type='button';reset.addEventListener('click',()=>{Object.keys(selected).forEach(k=>selected[k]=null);limit=4;render()});summary.append(count,reset);sec.append(summary);
    const grid=el('div','jt-finder-grid');sec.append(grid);const more=pair(el('button','jt-finder-more jt-polish-cta'),'VIEW MORE','さらに表示','jt-polish-en','jt-polish-jp');more.type='button';more.addEventListener('click',()=>{limit+=12;render();});sec.append(more,note('曲の分類は着想曲や演奏の特徴に基づく目安です（アレンジによって異なります）。カフェインは原材料表示に基づく分類です。価格・販売状況は商品ページでご確認ください。','Musical styles are indicative and may vary by arrangement. Caffeine categories are based on ingredients. Please check each product page for current price and availability.'));
    function render(){for(const[b,k,v]of buttons)b.setAttribute('aria-pressed',String(selected[k]===v));const chosen=Object.entries(selected).filter(([,v])=>v);const found=teas.filter(x=>chosen.every(([k,v])=>tags(x,k).includes(v)));grid.replaceChildren();count.replaceChildren();count.append(el('span','jt-finder-ja',chosen.length?`${found.length}種類のお茶`:`おすすめから表示（${teas.length}種類）`),el('span','jt-finder-en',chosen.length?`${found.length} teas found`:`${teas.length} teas to discover`));reset.disabled=!chosen.length;
      if(!found.length)grid.append(pair(el('p','jt-finder-empty'),'No matching teas. Try removing a filter.','条件に合うお茶が見つかりませんでした。選択を1つ解除してお試しください。'));
      for(const x of found.slice(0,limit)){const match=chosen.map(([,v])=>v);const reason=match.length?match.join(' · '):unique([...tags(x,'moods'),...tags(x,'tastes')]).slice(0,2).join(' · ');grid.append(card(x,reason));}more.hidden=found.length<=limit;}
    sec.append(pair(link('',explore,'jt-finder-page-back'),'EXPLORE TEAS','ほかの方法でお茶を選ぶ'));
    if(anchor.id==='itemthumbs')anchor.before(sec);else anchor.after(sec);
    render();document.documentElement.classList.add('jt-finder-page');}
  function related(){const m=path.match(/^\/items\/(\d+)$/);if(!m||q('.jt-finder-related'))return;const current=valid.find(x=>String(x.id)===m[1]);if(!current)return;const anchor=q('#relatedItems-title')||q('#viewhistoryBox');if(!anchor)return;
    const nativeIDs=new Set(all('#relatedItems a[href*="/items/"]').map(a=>a.href.match(/\/items\/(\d+)/)?.[1]));
    const ranked=teas.filter(t=>String(t.id)!==m[1]).map(t=>{const taste=tags(t,'tastes').filter(v=>tags(current,'tastes').includes(v));const mood=tags(t,'moods').filter(v=>tags(current,'moods').includes(v));const genre=tags(t,'genres').filter(v=>tags(current,'genres').includes(v));return{t,taste,mood,genre,score:taste.length*4+mood.length*2+genre.length*2-Number(nativeIDs.has(String(t.id)))*.5};}).filter(r=>r.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
    if(!ranked.length)return;const sec=el('section','jt-finder-related');intro(sec,'SIMILAR TEAS','このお茶がお好きな方へ。','香りや味わい、音楽の雰囲気が響き合う一杯。','Teas with similar aromas, flavours and musical moods.');const grid=el('div','jt-finder-grid');for(const r of ranked)grid.append(card(r.t,unique([...r.taste,...r.mood,...r.genre]).slice(0,3).join(' · ')));sec.append(grid,note('価格・販売状況は各商品ページでご確認ください。','See each product page for current price and availability.'),cta('音楽・好みからお茶を探す','FIND YOUR TEA',finderURL));anchor.before(sec);}
  function run(){
    if(!valid.length)return;
    finderURL=nativeFinderPath()||finderURL;
    // Keep old bookmarked Finder links working, but leave the normal A–Z page untouched.
    if(path===music && location.hash==='#jtea-tea-finder'){location.replace(finderURL);return;}
    styles();addNav();categoryCards();
    if(isDedicated())finder();else if(path==='/')teaser(q('#itemthumbs'));
    related();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
  setTimeout(run,700);setTimeout(run,1800);
})();
