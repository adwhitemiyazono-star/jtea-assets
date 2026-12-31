/* PREVIEW ONLY: delays BASE stock/price responses by 6 seconds. Never use in public header. */

;(()=>{
  const legacy=document.createElement('style');
  legacy.id='jt-v60-unpublished-tea';
  legacy.textContent=`
    .jt-finder-card:is(a[href$="/items/125165637"],a[href$="/items/125165637/"],a[href*="/items/125165637?"],a[href*="/items/125165637#"]),
    .jt-finder-card:has(a[href$="/items/125165637"]),
    .jt-discovery-card:has(a[href$="/items/125165637"]),
    .jt-search-suggestions li:has(a[href$="/items/125165637"]),
    .jt-search-suggestions a[href$="/items/125165637"],
    .jt-search-suggestions a[href$="/items/125165637/"],
    .jt-search-suggestions a[href*="/items/125165637?"],
    #jt-v58-live-suggestions a[href$="/items/125165637"] {display:none!important}
  `;
  document.head.append(legacy);
})();
/* v57 — subtotal tax/shipping note only: use canonical real texts, never repeated
   CSS-generated fragments. The earlier listing script may reapply its marker classes
   after any form mutation; the scoped rules remain valid before and after that. */
;(()=>{
  'use strict';
  const style=document.createElement('style');
  style.id='jt-v57-subtotal-note-fix';
  style.textContent=`
html body #item_page_wrap #item-body .jt-v33-subtotal.jt-v33-subtotal.jt-v33-subtotal .jt-v33-subtotal-value::after,
html body #item_page_wrap #item-body .jt-v33-subtotal.jt-v33-subtotal.jt-v33-subtotal > .jt-v33-subtotal-note::after,
html body #item_page_wrap #item-body .jt-v33-subtotal.jt-v33-subtotal.jt-v33-subtotal > .jt-v33-en::after{
  content:none!important;display:none!important
}
html body #item_page_wrap #item-body .jt-v33-subtotal.jt-v33-subtotal.jt-v33-subtotal > .jt-v33-subtotal-note{
  font-size:11px!important;line-height:1.25!important
}
html body #item_page_wrap #item-body .jt-v33-subtotal.jt-v33-subtotal.jt-v33-subtotal > .jt-v33-en{
  font-size:10px!important;line-height:1.2!important
}
`;
  document.head.append(style);
})();
/* JAZZ & TEA v40: desktop search candidate typography and spacing only, v39 baseline.
   Mobile candidate appearance and native BASE theme/functionality retained. */
;(()=>{
'use strict';
const jtNativePreviewPrefix=location.hostname==='admin.thebase.com'?
 (location.pathname.match(/^\/shop_preview\/[^/]+(?=\/|$)/)||[])[0]||'':'';
const jtNativePath=p=>jtNativePreviewPrefix&&p.startsWith(jtNativePreviewPrefix)?p.slice(jtNativePreviewPrefix.length)||'/':p;
const jtNativeURL=s=>{
 if(!jtNativePreviewPrefix)return s;
 try{
  const u=new URL(s,location.href);
  if(u.hostname===location.hostname&&u.pathname.startsWith(jtNativePreviewPrefix))return u.href;
  if(!['www.jtea.shop','jtea.shop',location.hostname].includes(u.hostname)||!/^\/(?:items\/\d+|categories\/\d+|search)(?:\/|$)/.test(u.pathname))return s;
  return location.origin+jtNativePreviewPrefix+u.pathname+u.search+u.hash;
 }catch{return s}
};
// BASE generates some native Finder links after this script runs. Normalize the
// one exact Finder route only in the official unsaved preview.
if(jtNativePreviewPrefix){
 const normalizeFinderAnchor=a=>{
  if(!a.matches?.('a[href]'))return;
  try{
   const u=new URL(a.getAttribute('href'),location.href);
   if(!['www.jtea.shop','jtea.shop',location.hostname].includes(u.hostname)||
      !/^\/categories\/6778139\/?$/.test(u.pathname)||
      u.searchParams.get('tea-finder')!=='1')return;
   const dest=jtNativeURL(u.href);
   if(dest!==a.href)a.href=dest;
  }catch{}
 };
 const normalizeFinderTree=n=>{
  if(n.nodeType!==1)return;
  normalizeFinderAnchor(n);
  for(const a of n.querySelectorAll?.('a[href*="tea-finder=1"]')||[])normalizeFinderAnchor(a);
 };
 const start=()=>{
  normalizeFinderTree(document.body);
  if(window.MutationObserver)new MutationObserver(records=>{
   for(const r of records){
    if(r.type==='attributes')normalizeFinderAnchor(r.target);
    else for(const n of r.addedNodes)normalizeFinderTree(n);
   }
  }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
}
/* JAZZ & TEA — site-wide polish v12
   Presentation only. Existing links, forms, purchase controls and data stay intact. */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add("jt-polish-v8","jt-polish-v9","jt-polish-v10","jt-polish-v11","jt-polish-v12");
  const path = jtNativePath(location.pathname).replace(/\/+$/, '') || '/';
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
  if(!/^\/items\/171006352\/?$/.test(jtNativePath(location.pathname)))return;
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
    const bookingLink=desc.querySelector('a[href="https://booking.jtea.jp/base-lesson/"]');
    const availabilityLink=desc.querySelector('a[href="https://booking.jtea.jp/availability/"]');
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
      if(availabilityLink&&p.contains(availabilityLink)){
        availabilityLink.classList.add('jl-booking-link');
        availabilityLink.replaceChildren(newNode('span','jd-button-en','CHECK AVAILABILITY & HOLD'),newNode('span','jd-button-jp','空き状況の確認・仮予約'));
        availabilityLink.setAttribute('aria-label','空き状況の確認・仮予約 / Check Availability & Hold');
      }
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

/* Date-aware selection, no external API; demo catalogue only. Dates use Japan time.
 * Official references: https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html
 * https://www.unesco.org/en/international-jazz-day
 * https://www.un.org/en/observances/international-tea-day
 * https://www.elysee.fr/la-presidence/la-fete-nationale-du-14-juillet
 */
(function(root){
'use strict';
const pad=n=>String(n).padStart(2,'0');
const parts=(now=new Date())=>Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
const today=now=>{const p=parts(now);return p.year+'-'+p.month+'-'+p.day};
const occasion=now=>{const h=Number(parts(now).hour);return h<12?'朝・午前':h<17?'午後':h<20?'夕暮れ':'夜'};
const tag=(x,k)=>Array.isArray(x[k])?x[k]:x[k]?[x[k]]:[];
const md=d=>d.slice(5);
const dateOf=d=>new Date(d+'T00:00:00Z');
const iso=d=>d.toISOString().slice(0,10);
const addDays=(d,n)=>iso(new Date(dateOf(d).getTime()+n*86400000));
const nthMonday=(y,m,n)=>{let d=new Date(Date.UTC(y,m-1,1));return y+'-'+pad(m)+'-'+pad(1+(8-d.getUTCDay())%7+7*(n-1))};
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;h=Math.imul(h,0xc2b2ae35);return (h^h>>>16)>>>0}
const explicit=(ids,t)=>ids.includes(t.id);
const has=(t,k,vs)=>tag(t,k).some(v=>vs.includes(v));
const pickEvents=[
 {id:'christmas',label:'クリスマス',en:'Christmas Selection',date:d=>md(d)==='12-25',description:'華やかで温かなクリスマスに。スパイスや柑橘、甘やかな香りをセレクト。',reason:t=>{let r=[];if(has(t,'tastes',['スパイス']))r.push('スパイス');if(has(t,'tastes',['柑橘']))r.push('柑橘');if(has(t,'tastes',['甘やか']))r.push('甘やかな香り');return r},score:t=>3*Number(has(t,'tastes',['スパイス']))+2*Number(has(t,'tastes',['柑橘']))+Number(has(t,'tastes',['甘やか'])),minimum:3},
 {id:'marine',label:'海の日',en:'Marine Day Selection',date:d=>d===nthMonday(+d.slice(0,4),7,3),description:'海を思わせる青い水色（すいしょく）と爽やかな味わいの一杯。',reason:t=>[...(has(t,'colors',['瑠璃'])?['瑠璃の水色']:[]),...(has(t,'tastes',['爽やか'])?['爽やかな味わい']:[])],score:t=>4*Number(has(t,'colors',['瑠璃']))+2*Number(has(t,'tastes',['爽やか']))+Number(explicit(['52982196','75521748','74876705','82692388'],t)),minimum:4,source:'https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html'},
 {id:'france',label:'フランスの祝日',en:'14 July – French Selection',date:d=>md(d)==='07-14',description:'フランスの音楽文化に着想を得たお茶を楽しむ一日。シャンソンからジャズまで。',reason:t=>({127152550:['フランスのシャンソン'],74856155:['エディット・ピアフ'],82692408:['ミシェル・ペトルチアーニ'],74877726:['サシャ・ディステル'],52979509:['シャンソンに由来する曲'],82692412:['フランスの原曲']}[t.id]||[]),score:t=>explicit(['127152550','74856155','82692408','74877726','52979509','82692412'],t)?5:0,minimum:5,source:'https://www.elysee.fr/la-presidence/la-fete-nationale-du-14-juillet'},
 {id:'jazz',label:'国際ジャズデー',en:'International Jazz Day',date:d=>md(d)==='04-30',description:'ジャズの名曲に着想を得たお茶で、音楽と一杯の調和を楽しむ日。',reason:t=>tag(t,'genres').filter(v=>/ジャズ|ビバップ|スウィング|ブルース/.test(v)).slice(0,2),score:t=>has(t,'genres',['ビバップ／モダン・ジャズ','スウィング／ジャズ・スタンダード','フュージョン／現代ジャズ','ブルース／ソウル'])?5:0,minimum:5,source:'https://www.unesco.org/en/international-jazz-day'},
 {id:'tea',label:'国際お茶の日',en:'International Tea Day',date:d=>md(d)==='05-21',description:'世界のお茶文化に思いを馳せる一日。茶葉をベースにした、個性の異なるブレンドを。',reason:t=>['茶葉を使用したブレンド',...t.tastes.slice(0,1)],score:t=>/紅茶|緑茶|白茶|烏龍|ウーロン|煎茶|ほうじ茶|プーアル|黄茶/.test(t.ingredients||'')?5:0,minimum:5,source:'https://www.un.org/en/observances/international-tea-day'},
 {id:'valentine',label:'バレンタインデー',en:'Valentine’s Selection',date:d=>md(d)==='02-14',description:'ロマンティックな曲と香りを、贈り物や自分への一杯に。',reason:t=>[...(t.id==='40324011'?['My Funny Valentine']:[]),...(has(t,'moods',['ロマンティック'])?['ロマンティックな曲の雰囲気']:[]),...(has(t,'tastes',['甘やか','フローラル'])?['甘やかな香り']:[])],score:t=>5*Number(t.id==='40324011')+3*Number(has(t,'moods',['ロマンティック']))+Number(has(t,'tastes',['甘やか','フローラル'])),minimum:3}
];
const getEvent=d=>pickEvents.find(x=>x.date(d))||null;
const seasons={winter:{label:'冬',tastes:['スパイス','深いコク','甘やか']},spring:{label:'春',tastes:['フローラル','軽やか','爽やか']},summer:{label:'夏',tastes:['爽やか','柑橘','フルーティー']},autumn:{label:'秋',tastes:['香ばしい','深いコク','甘やか']}};
const getSeason=d=>{const m=Number(d.slice(5,7));return m===12||m<3?seasons.winter:m<6?seasons.spring:m<9?seasons.summer:seasons.autumn};
function ordinaryBase(list,d,occ){
 const season=getSeason(d);
 let pool=list.filter(t=>tag(t,'occasions').includes(occ));
 if(occ==='夜'){
  const caffeineFree=pool.filter(t=>t.caffeine==='ノンカフェイン');
  if(caffeineFree.length>=6)pool=caffeineFree;
 }
 if(pool.length<3)pool=list;
 // Alternating stable cohorts ensure new teas every ordinary day, with seasonal/date-based ranking inside each cohort.
 const sorted=[...pool].sort((a,b)=>hash('cohort|'+occ+'|'+a.id)-hash('cohort|'+occ+'|'+b.id));
 const parity=Math.floor(dateOf(d).getTime()/86400000)%2;
 const cohort=sorted.filter((_,i)=>i%2===parity);
 const ranking=pool=>(pool.map(t=>({t,score:tag(t,'tastes').filter(v=>season.tastes.includes(v)).length*3+hash(d+'|'+occ+'|'+t.id)/4294967296*8})).sort((a,b)=>b.score-a.score).map(x=>x.t));
 return cohort.length>=3?[...ranking(cohort),...ranking(sorted.filter(t=>!cohort.includes(t)))]:ranking(pool);
}
function select(catalog,d,occ,override=[]){
 const list=catalog.filter(t=>!t.soldOut);
 const event=getEvent(d),season=getSeason(d);
 let ranked,reason;
 if(event){
  ranked=list.map(t=>({t,score:event.score(t)})).filter(x=>x.score>=event.minimum).sort((a,b)=>(b.score+Number(has(b.t,'occasions',[occ]))*2+Number(occ==='夜'&&b.t.caffeine==='ノンカフェイン')*2)-(a.score+Number(has(a.t,'occasions',[occ]))*2+Number(occ==='夜'&&a.t.caffeine==='ノンカフェイン')*2)||hash(d+'|'+occ+'|'+b.t.id)-hash(d+'|'+occ+'|'+a.t.id)).map(x=>x.t);
  reason=t=>event.reason(t);
 }else{
  ranked=ordinaryBase(list,d,occ);
  reason=t=>[...(tag(t,'occasions').includes(occ)?[occ+'におすすめ']:[]),...tag(t,'tastes').filter(v=>season.tastes.includes(v)).slice(0,1)];
 }
 const fixed=[...new Set(override)].map(id=>list.find(t=>t.id===String(id))).filter(Boolean).slice(0,3);
 const choices=[...fixed,...ranked.filter(t=>!fixed.some(x=>x.id===t.id))].slice(0,3);
 if(choices.length<3)for(const t of ordinaryBase(list,d,occ)){if(!choices.some(x=>x.id===t.id))choices.push(t);if(choices.length===3)break;}
 return {event,season,choices,ranked,reason:t=>fixed.some(x=>x.id===t.id)?['三鈴さんのセレクト']:reason(t),fixed:fixed.length};
}
function sampleDates(year){return[{label:'クリスマス',date:year+'-12-25'},{label:'海の日',date:nthMonday(year,7,3)},{label:'フランスの祝日',date:year+'-07-14'},{label:'国際ジャズデー',date:year+'-04-30'},{label:'国際お茶の日',date:year+'-05-21'},{label:'バレンタインデー',date:year+'-02-14'}]}
root.JTEADates={today,occasion,nthMonday,getEvent,getSeason,select,sampleDates,addDays};
})(typeof window==='undefined'?globalThis:window);

/* JAZZ & TEA — TEA FINDER v3 — independent view with native category navigation. Public tea links only; no checkout, stock, price or tracking changes. */
(() => {
  'use strict';
  const DATA = [{"id":"59617004","title":"Someday My Prince Will Come（いつか王子様が）","subtitle":"ローズとバニラ香る紅茶","url":"https://www.jtea.shop/items/59617004","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0914ddac5037bf88473841cb14e44cc4.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1700,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ワルツ／クラシック","ポップス／映画音楽"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","甘やか"],"reason":"甘い旋律が、時間を包む。ローズとバニラ香る紅茶。","source":"https://www.jtea.shop/items/59617004","music":"Someday My Prince Will Come / Frank Churchill （Inspired by Bill Evans Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"紅茶（インド、スリランカ）、ローズペタル（モロッコ）、バニラビーンズ（パプアニューギニア）","subtitleEn":"Black Tea with Rose & Vanilla","colors":["琥珀"]},{"id":"96282195","title":"Joy To The World（ジョイトゥザワールド）","subtitle":"オレンジとバニラ香る冬のスパイス紅茶","url":"https://www.jtea.shop/items/96282195","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0d6eeeb576acd21e3830f3eacc3e3e32.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":true,"genres":["ポップス／映画音楽"],"moods":["おだやか","ノスタルジック"],"tastes":["フローラル","柑橘","スパイス","甘やか"],"reason":"冬の香りが、静かに広がる。オレンジとバニラ香る冬のスパイス紅茶。","source":"https://www.jtea.shop/items/96282195","music":"Joy To The World / George Friedrich Handel （Inspired by Nat king Cole)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（インド）、オレンジピール、バニラビーンズ、シナモン、スターアニス、クローブ、マリーゴールド、サフラワー","subtitleEn":"Winter Spiced Black Tea with Orange & Vanilla","colors":[]},{"id":"74856155","title":"La Vie en Rose（ラヴィアンローズ）","subtitle":"花とスパイスの甘酸っぱいハーブティー","url":"https://www.jtea.shop/items/74856155","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3b2a79e16f6250c9895d221c66c17de5.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["華やか","ロマンティック"],"tastes":["フローラル","柑橘","フルーティー","スパイス","甘やか","深いコク"],"reason":"甘酸っぱい、愛の熱情。花とスパイスの甘酸っぱいハーブティー。","source":"https://www.jtea.shop/items/74856155","music":"La Vie en Rose / Edith Piaf （Inspired by Nicki Parott）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜"],"ingredients":"ローズヒップ （チリ）、ハイビスカス（エジプト）、シナモン（スリランカ ）、オレンジピール（タンザニア）、クローブ（インドネシア）、ピンクペッパー（マダガスカル）","subtitleEn":"Sweet-Tart Herbal Tea with Flowers & Spices","colors":["紅"]},{"id":"74877726","title":"The Good Life（ザ・グッドライフ）","subtitle":"花束のように香る和紅茶","url":"https://www.jtea.shop/items/74877726","image":"https://baseec-img-mng.akamaized.net/images/item/origin/e3ef02807fb893c853097fd807a61644.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["華やか","おだやか"],"tastes":["フローラル","甘やか"],"reason":"花束のように、やわらかく広がる。花束のように香る和紅茶。","source":"https://www.jtea.shop/items/74877726","music":"The Good Life /Sacha Distel （Inspired by Tony Bennett)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夜","読書・休憩"],"ingredients":"紅茶（宮崎県）、ローズペタル（モロッコ）、エルダーフラワー（アルバニア）、ヒース（フランス）、マリーゴールド（エジプト）","subtitleEn":"Bouquet-Scented Japanese Black Tea","colors":["伽羅"]},{"id":"89485056","title":"Velvet Moon（ベルベットムーン）","subtitle":"倉敷産オリーブの深紅のハーブティー","url":"https://www.jtea.shop/items/89485056","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c062b3484f69b69a93edd61aa2500f2e.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","洗練"],"tastes":["フルーティー","深いコク"],"reason":"夜の縁に触れる、やわらかな月光。倉敷産オリーブの深紅のハーブティー。","source":"https://www.jtea.shop/items/89485056","music":"Velvet Moon /Tommy Flanagan (Inspired by Tommy Flanagan Trio)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜"],"ingredients":"ローズヒップ(チリ)、ハイビスカス(エジプト)、ステビア(中国)、ラベンダー(アルバニア)、バタフライピー(ラオス)、オリーブの葉(倉敷)","subtitleEn":"Crimson Herbal Tea with Kurashiki Olive","colors":["紅"]},{"id":"82766124","title":"Pretend（プリテンド）","subtitle":"ゆずとバニラ香るスパイスティー","url":"https://www.jtea.shop/items/82766124","image":"https://baseec-img-mng.akamaized.net/images/item/origin/fd4b712ea027e87160b12c991983ce32.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2000,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["柑橘","フルーティー","スパイス","爽やか","甘やか"],"reason":"ゆずのほろ苦さが、冬の午後に寄り添う。ゆずとバニラ香るスパイスティー。","source":"https://www.jtea.shop/items/82766124","music":"Pretend / Dan Belloc & Lew Douglas & Cliff Parman & Frank Lavere （Inspired by Nat King Cole)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ローズヒップ（チリ）、カルダモン、シナモン、 バニラビーンズ、ゆずピール（徳島県）","subtitleEn":"Spiced Tea with Yuzu & Vanilla","colors":["琥珀"]},{"id":"40323525","title":"A Lover’s Concerto（ラヴァーズ・コンチェルト）","subtitle":"ジュニパーベリーとミント香る紅茶","url":"https://www.jtea.shop/items/40323525","image":"https://baseec-img-mng.akamaized.net/images/item/origin/4cc1fae38f96e7013acc0a162bc2958e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽","ワルツ／クラシック"],"moods":["軽やか","おだやか"],"tastes":["フルーティー","爽やか"],"reason":"森の息づかいが、ふんわりと。ジュニパーベリーとミント香る紅茶。","source":"https://www.jtea.shop/items/40323525","music":"A Lover’s Concerto / Sandy Linzer & Denny Randell （Inspired by Sarah Lois Vaughan)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"紅茶（中国）、ジュニパーベリー（ブルガリア）、ローズマリー（アルバニア）、ペパーミント（エジプト）","subtitleEn":"Black Tea with Juniper Berry & Mint","colors":["琥珀"]},{"id":"21932874","title":"’S Wonderful（ス・ワンダフル）","subtitle":"華やかなフローラル紅茶","url":"https://www.jtea.shop/items/21932874","image":"https://baseec-img-mng.akamaized.net/images/item/origin/5bf4456f2a8d8e5641e63561eab9bc8c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","軽やか"],"tastes":["フローラル","柑橘","甘やか"],"reason":"浮き立つ気持ちを、抑えない。華やかなフローラル紅茶。","source":"https://www.jtea.shop/items/21932874","music":"’S Wonderful / George Gershwin （Inspired by Diana Krall）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（スリランカ）、ローズペタル（ モロッコ）、ラベンダー（アルバニア）、リンデン（コソボ）、オレンジピール（タンザニア）","subtitleEn":"Radiant Floral Black Tea","colors":["琥珀"]},{"id":"127152550","title":"C’est si Bon（セ・シ・ボン）","subtitle":"ローズと柑橘香る釜炒り緑茶","url":"https://www.jtea.shop/items/127152550","image":"https://baseec-img-mng.akamaized.net/images/item/origin/5535e4da7b63fc8e1950d2fe56d054d1.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2000,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","軽やか"],"tastes":["フローラル","柑橘","爽やか","香ばしい"],"reason":"透き通る、歓び。ローズと柑橘香る釜炒り緑茶。","source":"https://www.jtea.shop/items/127152550","music":"C’est si Bon / Henri Betti （Inspired by Thomas Dutron）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","読書・休憩","リフレッシュ"],"ingredients":"緑茶（熊本県-お茶のカジハラ）、レモンバーベナ(トルコ)、ローズペタル(モロッコ)","subtitleEn":"Pan-fired Green Tea with Rose & Citrus","colors":["黄金"]},{"id":"23677313","title":"Misty（ミスティ）","subtitle":"花々が香る甘やかなルイボスティー","url":"https://www.jtea.shop/items/23677313","image":"https://baseec-img-mng.akamaized.net/images/item/origin/bcc547456cf67bc6ac5026d43f3e7f7e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"霧のち、甘美。花々が香る甘やかなルイボスティー。","source":"https://www.jtea.shop/items/23677313","music":"Misty / Erroll Garner （Inspired by Kei Kobayashi）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夜","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、ローズペタル、ステビア、レモンバーベナ、オレンジピール","subtitleEn":"Sweet Floral Rooibos Tea","colors":["山吹"]},{"id":"52982172","title":"Satin Doll（サテンドール）","subtitle":"ルビー色のハイビスカス＆ローズヒップティー","url":"https://www.jtea.shop/items/52982172","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6240597a1ceb8247a8e78e6a384d73ec.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","洗練"],"tastes":["フルーティー","甘やか"],"reason":"ルビーが、そっと煌めく。ルビー色のハイビスカス＆ローズヒップティー。","source":"https://www.jtea.shop/items/52982172","music":"Satin Doll / Duke Ellington & Billy Strayhorn （Inspired by Carol Sloane）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","リフレッシュ"],"ingredients":"ハイビスカス（エジプト）、ローズヒップ（チリ） 、ステビア（パラグアイ）","subtitleEn":"Ruby Hibiscus & Rosehip Tea","colors":["紅"]},{"id":"52979634","title":"My Favorite Things（マイ・フェイバリット・シングス）","subtitle":"アップルとシナモン香る紅茶","url":"https://www.jtea.shop/items/52979634","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d2322e9d35f888cb76cc4cbca8d8bd01.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","ワルツ／クラシック"],"moods":["おだやか","ノスタルジック"],"tastes":["フルーティー","スパイス","甘やか"],"reason":"心がほどける、甘い余韻。アップルとシナモン香る紅茶。","source":"https://www.jtea.shop/items/52979634","music":"My Favorite Things / Richard Rodgers （Inspired by Lauren Henderson)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（スリランカ）、アップルピース（ハンガリー）、カモミール（エジプト）、ローズヒップ （チリ）、シナモン（スリランカ）","subtitleEn":"Black Tea with Apple & Cinnamon","colors":["琥珀"]},{"id":"52982366","title":"No Moon at All（ノームーン・アットオール）","subtitle":"バニラ香るケニア紅茶","url":"https://www.jtea.shop/items/52982366","image":"https://baseec-img-mng.akamaized.net/images/item/origin/2e00f8cc5fe27feb4955e843d837f358.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","ノスタルジック"],"tastes":["甘やか","深いコク"],"reason":"月のない夜に。バニラ香るケニア紅茶。","source":"https://www.jtea.shop/items/52982366","music":"No Moon at All / David Mann &Redd Evans","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"紅茶（ケニア）、バニラビーンズ（パプアニューギニア）","subtitleEn":"Kenyan Black Tea with Vanilla","colors":["琥珀"]},{"id":"44788230","title":"So What（ソー・ホワット）","subtitle":"柑橘香るアールグレイ","url":"https://www.jtea.shop/items/44788230","image":"https://baseec-img-mng.akamaized.net/images/item/origin/1d78b2738daed0cc6856804f08877689.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["軽やか","洗練"],"tastes":["柑橘","爽やか"],"reason":"ふと立ち止まる、澄んだひととき。柑橘香るアールグレイ。","source":"https://www.jtea.shop/items/44788230","music":"So What / Miles Davis","confidence":"medium","metadataSources":["https://milesdavis.com/albums/kind-of-blue/"],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","リフレッシュ"],"ingredients":"紅茶（中国）、ベルガモットピール（ イタリア）、オレンジピール（タンザニア）","subtitleEn":"Citrus-Scented Earl Grey","colors":["琥珀"]},{"id":"52979509","title":"Autumn Leaves（枯葉）","subtitle":"シナモンとアニス香るルイボスティー","url":"https://www.jtea.shop/items/52979509","image":"https://baseec-img-mng.akamaized.net/images/item/origin/7505b19787c97619d74be6d07467163c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["スパイス","甘やか","深いコク"],"reason":"季節の移ろい、ほろ苦い甘さ。シナモンとアニス香るルイボスティー。","source":"https://www.jtea.shop/items/52979509","music":"Autumn Leaves / Joseph Kosma （Inspired by Nicki Parott）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夕暮れ","夜","読書・休憩","食事・お菓子"],"ingredients":"ルイボス（南アフリカ）、リコリス（中国）、ダンデライオン （ポーランド）、アニス（エジプト）、シナモン（スリランカ）","subtitleEn":"Rooibos Tea with Cinnamon & Anise","colors":["山吹"]},{"id":"82692342","title":"Nica’s Dream（ニカの夢）","subtitle":"ペッパーとカルダモン香る鉄観音烏龍茶","url":"https://www.jtea.shop/items/82692342","image":"https://baseec-img-mng.akamaized.net/images/item/origin/8706e9027fe9d5ec45cd067d44e41c63.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ボサノヴァ／ラテン"],"moods":["情熱的","洗練"],"tastes":["スパイス"],"reason":"スパイスがささやく、熱を帯びた空気。ペッパーとカルダモン香る鉄観音烏龍茶。","source":"https://www.jtea.shop/items/82692342","music":"Nica’s Dream / Horace Silver （Inspired by Horace Silver Qiuntet)","confidence":"medium","metadataSources":["https://store.bluenote.com/collections/rewards-eligible/products/kenny-burrell-k-b-blues-lp-blue-note-tone-poet-series"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"鉄観音（中国）、ブラックペッパー、ピンクペッパー、カルダモン、ジンジャー","subtitleEn":"Tieguanyin Oolong with Pepper & Cardamom","colors":["琥珀"]},{"id":"44788494","title":"By Myself（バイ・マイセルフ）","subtitle":"クローブとオレンジ香るアッサム紅茶","url":"https://www.jtea.shop/items/44788494","image":"https://baseec-img-mng.akamaized.net/images/item/origin/69600302e338c86c15ac3b7e1c74d457.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ノスタルジック","おだやか"],"tastes":["柑橘","スパイス","深いコク"],"reason":"冬の空気が、やさしく深まる。クローブとオレンジ香るアッサム紅茶。","source":"https://www.jtea.shop/items/44788494","music":"By Myself / Arthur Schwartz & Howard Dietz （Inspired by Helen Merrill)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"アッサム紅茶（インド）、クローブ（インドネシア）、オレンジピール（タンザニア）","subtitleEn":"Assam Black Tea with Clove & Orange","colors":["琥珀"]},{"id":"44794786","title":"Nebulosa（ネブロサ）","subtitle":"黒文字香るブレンド緑茶","url":"https://www.jtea.shop/items/44794786","image":"https://baseec-img-mng.akamaized.net/images/item/origin/22e57b3fc30c9166ddfac1f161ac6a57.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","洗練"],"tastes":["爽やか"],"reason":"静けさが、ほどけていく。黒文字香るブレンド緑茶。","source":"https://www.jtea.shop/items/44794786","music":"Nebulosa / Tenorio Jr.","confidence":"medium","metadataSources":["https://mrbongo.bandcamp.com/album/embalo"],"caffeine":"カフェインを含む","occasions":["朝・午前","リフレッシュ"],"ingredients":"緑茶（静岡、鹿児島）、黒文字（島根県）","subtitleEn":"Green Tea with Kuromoji","colors":["黄金"]},{"id":"75521798","title":"Impressions（インプレッションズ）","subtitle":"ローズマリーとラベンダー香るほうじ茶","url":"https://www.jtea.shop/items/75521798","image":"https://baseec-img-mng.akamaized.net/images/item/origin/46a78c644a643b1ec9e3ba9064cdfd2b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","洗練"],"tastes":["フローラル","香ばしい"],"reason":"そっと気持ちを切り替える香りの余韻。ローズマリーとラベンダー香るほうじ茶。","source":"https://www.jtea.shop/items/75521798","music":"Impressions / John Coltrane （Inspired by John Coltrane)","confidence":"medium","metadataSources":["https://www.johncoltrane.com/biography/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩","リフレッシュ"],"ingredients":"ほうじ茶（静岡県）、ローズマリー、ラベンダー","subtitleEn":"Hojicha with Rosemary & Lavender","colors":["伽羅"]},{"id":"82692287","title":"Black Orpheus（黒いオルフェ）","subtitle":"カカオとベルガモット香る紅茶","url":"https://www.jtea.shop/items/82692287","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c66441ec1552e5c350b7fa9453805f36.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ボサノヴァ／ラテン","ポップス／映画音楽"],"moods":["ノスタルジック","洗練"],"tastes":["フローラル","柑橘","爽やか","深いコク"],"reason":"夜の境界に漂う、深い余韻。カカオとベルガモット香る紅茶。","source":"https://www.jtea.shop/items/82692287","music":"Black Orpheus / Luiz Bonf （Inspired by Miles Davis)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（インド、ケニア）、カカオニブ、ベルガモットピール、リンデン","subtitleEn":"Black Tea with Cacao & Bergamot","colors":["伽羅"]},{"id":"52982182","title":"Stella by Starlight（星影のステラ）","subtitle":"花と果実のハーブティー","url":"https://www.jtea.shop/items/52982182","image":"https://baseec-img-mng.akamaized.net/images/item/origin/48ed5c423153a71e6223512240eb0066.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","フルーティー","爽やか"],"reason":"夜空を見上げるように、ひと息。花と果実のハーブティー。","source":"https://www.jtea.shop/items/52982182","music":"Stella by Starlight / Victor Young & Ned Washington （Inspired by Nikki Yanofsky)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夕暮れ","読書・休憩"],"ingredients":"アップルピース（ハンガリー）、ローズヒップ（チリ） 、ラベンダー(アルバニア）、バタフライピー（ラオス）、ハイビスカス（エジプト）","subtitleEn":"Herbal Tea with Flowers & Fruit","colors":["紫"]},{"id":"40324011","title":"My Funny Valentine（マイファニー・バレンタイン）","subtitle":"ベルガモットとラベンダー香るダージリン紅茶","url":"https://www.jtea.shop/items/40324011","image":"https://baseec-img-mng.akamaized.net/images/item/origin/02e3e7828145d6f29be5d482b0bd4400.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ロマンティック","洗練"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"深い味わいに、心ほどける一杯。ベルガモットとラベンダー香るダージリン紅茶。","source":"https://www.jtea.shop/items/40324011","music":"My Funny Valentine / Richard Rodgers （Inspired by Frank Sinatra )","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩","食事・お菓子"],"ingredients":"ダージリン紅茶(インド)、ベルガモット、ラベンダー、ローズマリー","subtitleEn":"Darjeeling Black Tea with Bergamot & Lavender","colors":["琥珀"]},{"id":"24173007","title":"Over the Rainbow（オーバーザレインボー）","subtitle":"ベルガモットとミント香る緑茶アールグレイ","url":"https://www.jtea.shop/items/24173007","image":"https://baseec-img-mng.akamaized.net/images/item/origin/83f0df3d63dca47ecaab3e87c30383e4.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽"],"moods":["軽やか","ノスタルジック"],"tastes":["柑橘","爽やか","甘やか"],"reason":"雨上がりの、光の架け橋。ベルガモットとミント香る緑茶アールグレイ。","source":"https://www.jtea.shop/items/24173007","music":"Over the Rainbow / Judy Garland （From the movie \"The Wizard of Oz\"）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["リフレッシュ"],"ingredients":"緑茶（宮崎県）、ペパーミント（エジプト）、柿の葉（島根県）、ローズマリー（アルバニア）、ベルガモットピール（イタリア）","subtitleEn":"Green Tea Earl Grey with Bergamot & Mint","colors":["黄金"]},{"id":"75521748","title":"Blue Giant（ブルージャイアント）","subtitle":"レモングラスと果実を重ねた和紅茶","url":"https://www.jtea.shop/items/75521748","image":"https://baseec-img-mng.akamaized.net/images/item/origin/761a0f1b1b7430610c6fd1bee067893d.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["フュージョン／現代ジャズ","ポップス／映画音楽"],"moods":["情熱的","軽やか"],"tastes":["柑橘","フルーティー","爽やか","甘やか"],"reason":"清澄な線が、まっすぐに。レモングラスと果実を重ねた和紅茶。","source":"https://www.jtea.shop/items/75521748","music":"Blue Giant / Hiromi Uehara (Inspired by Hiromi Uehara,Shun Ishikawa,)","confidence":"medium","metadataSources":["https://bluegiant-movie.jp/news/37/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","リフレッシュ"],"ingredients":"紅茶（宮崎県）、レモングラス、アップルピース、バタフライピー、ローズマリー","subtitleEn":"Japanese Black Tea with Lemongrass & Fruit","colors":["瑠璃"]},{"id":"52979590","title":"Sunrise（サンライズ）","subtitle":"アップルとカモミール香る白茶","url":"https://www.jtea.shop/items/52979590","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d4d70e05bfecbe1a3f4b75f7e8ecedad.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ポップス／映画音楽"],"moods":["おだやか","軽やか"],"tastes":["フローラル","柑橘","フルーティー"],"reason":"朝の光が、ふわりと立ちのぼる。アップルとカモミール香る白茶。","source":"https://www.jtea.shop/items/52979590","music":"Sunrise / Norah Jones （Inspired by Norah Jones)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩"],"ingredients":"アップルピース（ハンガリー）、カモミール（エジプト）、白牡丹（中国）、ローズヒップ（チリ）","subtitleEn":"White Tea with Apple & Chamomile","colors":[]},{"id":"74878130","title":"Old Folks（オールド・フォークス）","subtitle":"豊かなコクと深い余韻の中国紅茶","url":"https://www.jtea.shop/items/74878130","image":"https://baseec-img-mng.akamaized.net/images/item/origin/793bee7e0fb621ffdfed2e07aa9aee78.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["甘やか","深いコク"],"reason":"深い余韻が、ゆっくりと息をつく。豊かなコクと深い余韻の中国紅茶。","source":"https://www.jtea.shop/items/74878130","music":"Old Folks / Willard Robinson","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"紅茶（中国）","subtitleEn":"Rich, Deep Chinese Black Tea Blend","colors":["琥珀"]},{"id":"24172856","title":"Fly Me to the Moon（フライ・ミー・トゥ・ザ・ムーン）","subtitle":"ジャスミンと花々が香る紅茶","url":"https://www.jtea.shop/items/24172856","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a68ace3945adf67523d6925d61de879b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ロマンティック","華やか"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"月への憧れ、夢見るブレンド。ジャスミンと花々が香る紅茶。","source":"https://www.jtea.shop/items/24172856","music":"Fly Me to the Moon / Bart Howard （Inspired by Nicki Parrott）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"緑茶、紅茶、ジャスミン、ローズペタル、マリーゴールド、オレンジピール","subtitleEn":"Black Tea with Jasmine & Flowers","colors":["琥珀"]},{"id":"74876705","title":"Blue Moon（ブルームーン）","subtitle":"ゆずとミント香る釜炒り緑茶","url":"https://www.jtea.shop/items/74876705","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6ae2c88dce7d00b1ca06cac7aa302192.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","洗練"],"tastes":["柑橘","爽やか","甘やか"],"reason":"静けさが、青く滲む。ゆずとミント香る釜炒り緑茶。","source":"https://www.jtea.shop/items/74876705","music":"Blue Moon / Richard Rodgers & Lorenz Hart (Inspired by Julie London)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"釜炒り緑茶（宮崎県）、ローズマリー（アルバニア）、ゆずピール（徳島県）、スペアミント（エジプト）、バタフライピー（ラオス）","subtitleEn":"Pan-Fired Green Tea with Yuzu & Mint","colors":["瑠璃"]},{"id":"40274439","title":"Take Five（テイクファイブ）","subtitle":"アッサムとダージリンのブレンド紅茶","url":"https://www.jtea.shop/items/40274439","image":"https://baseec-img-mng.akamaized.net/images/item/origin/361348169ade6d1954f046da8de8d44e.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["軽やか","洗練"],"tastes":["爽やか"],"reason":"休息のリズムが、心の中に流れる。アッサムとダージリンのブレンド紅茶。","source":"https://www.jtea.shop/items/40274439","music":"Take Five / Paul Desmond （Inspired by The Dave Brubeck Quartet)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"インド紅茶(アッサム、ダージリン)","subtitleEn":"Assam & Darjeeling Black Tea Blend","colors":["琥珀"]},{"id":"59618996","title":"Mona Lisa（モナリザ）","subtitle":"ローズと龍眼を重ねた白茶","url":"https://www.jtea.shop/items/59618996","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d666760216e790ffd3fae1e43aa466cd.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","柑橘","フルーティー","スパイス","爽やか","甘やか"],"reason":"微笑みが、漂う時間。ローズと龍眼を重ねた白茶。","source":"https://www.jtea.shop/items/59618996","music":"Mona Lisa /Jay Livingston & Ray Evans （Inspired by European Jazz Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夜","読書・休憩"],"ingredients":"白牡丹（中国）、ローズペタル（モロッコ）、龍眼（中国）、オレンジピール（タンザニア）、ジンジャー（ベトナム）","subtitleEn":"White Tea with Rose & Longan","colors":[]},{"id":"82692283","title":"Cool Struttin’（クール・ストラッティン）","subtitle":"2種類のペッパーが香るスパイス紅茶","url":"https://www.jtea.shop/items/82692283","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a8eafd9ce1c98447a7f4dec08a8ea19c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","情熱的"],"tastes":["スパイス","爽やか"],"reason":"風が落ち着く、夜の歩幅。2種類のペッパーが香るスパイス紅茶。","source":"https://www.jtea.shop/items/82692283","music":"Cool Struttin’ / Sony Clark Inspired by Sony Clark)","confidence":"medium","metadataSources":["https://www.bluenote.com/artist/sonny-clark/"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"紅茶（インド）、ピンクペッパー、ブラックペッパー","subtitleEn":"Spiced Black Tea with Two Peppers","colors":["伽羅"]},{"id":"59618071","title":"Tennessee Waltz（テネシーワルツ）","subtitle":"ラベンダーとマジョラム香るほうじ茶","url":"https://www.jtea.shop/items/59618071","image":"https://baseec-img-mng.akamaized.net/images/item/origin/384ba16a1e04764228cfcf4595cb51ba.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ワルツ／クラシック"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","スパイス","甘やか","香ばしい"],"reason":"思い出に寄り添う、やさしい余韻。ラベンダーとマジョラム香るほうじ茶。","source":"https://www.jtea.shop/items/59618071","music":"Tennessee Waltz","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、ラベンダー（アルバニア）、マジョラム（エジプト）","subtitleEn":"Hojicha with Lavender & Marjoram","colors":["伽羅"]},{"id":"52979260","title":"Feeling Good（フィーリング・グッド）","subtitle":"カルダモンとジンジャー香るスパイス紅茶","url":"https://www.jtea.shop/items/52979260","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ca9b3c468a3e1c4967a770e5a06acf46.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ブルース／ソウル","ポップス／映画音楽"],"moods":["情熱的","洗練"],"tastes":["スパイス","甘やか"],"reason":"静かな強さを、胸に。カルダモンとジンジャー香るスパイス紅茶。","source":"https://www.jtea.shop/items/52979260","music":"Feeling Good / Anthony Newley & Leslie Bricusse （Inspired by Nina Simone)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩","リフレッシュ"],"ingredients":"紅茶（インド、ケニア）、カルダモン(グアテマラ)、ジンジャー(ベトナム)、クローブ(インドネシア)、シナモン(ベトナム)","subtitleEn":"Spiced Black Tea with Cardamom & Ginger","colors":["琥珀"]},{"id":"44794077","title":"Night and Day（ナイトアンドデイ）","subtitle":"ジャスミンと黒文字が香る緑茶","url":"https://www.jtea.shop/items/44794077","image":"https://baseec-img-mng.akamaized.net/images/item/origin/2951a3187dcb5cdc4ac2fe0d506c857e.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","華やか"],"tastes":["フローラル","柑橘"],"reason":"光と影、交わる時間。ジャスミンと黒文字が香る緑茶。","source":"https://www.jtea.shop/items/44794077","music":"Night and Day / Cole Porter （Inspired by Katharine McPhee)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"ジャスミン茶特級（中国）、黒文字（島根県）、オレンジピール（タンザニア）","subtitleEn":"Green Tea with Jasmine & Kuromoji","colors":["黄金"]},{"id":"79776077","title":"Namaskaram（ナマスカラム）","subtitle":"シナモンとカルダモン香るスパイスティー","url":"https://www.jtea.shop/items/79776077","image":"https://baseec-img-mng.akamaized.net/images/item/origin/7e70481737d624be904a77773fa4195e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["おだやか","洗練"],"tastes":["スパイス","甘やか"],"reason":"朝の息づかいが、やわらかく立ちのぼる。シナモンとカルダモン香るスパイスティー。","source":"https://www.jtea.shop/items/79776077","music":"Namaskaram / Nick Walters （Inspired by Nick Walters)","confidence":"medium","metadataSources":["https://nick-walters.bandcamp.com/album/padm-sana"],"caffeine":"ノンカフェイン","occasions":["朝・午前"],"ingredients":"ジンジャー（ベトナム）、バニラビーンズ（パプアニューギニア）、 シナモン（スリランカ）、カルダモン（グアテマラ）、ステビア（パラグアイ）","subtitleEn":"Spiced Tea with Cinnamon & Cardamom","colors":[]},{"id":"114262076","title":"Breezin’（ブリージン）","subtitle":"エルダーフラワーと柑橘香るハーブティー","url":"https://www.jtea.shop/items/114262076","image":"https://baseec-img-mng.akamaized.net/images/item/origin/340d2f36f73d7619e4c43e28d1f80dbe.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["軽やか","おだやか"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"風がそっと通り抜ける夕暮れ。エルダーフラワーと柑橘香るハーブティー。","source":"https://www.jtea.shop/items/114262076","music":"Breezin’ / Bobby Womack （Inspired by George Benson)","confidence":"medium","metadataSources":["https://www.grammy.com/news/list-celebrating-the-influence-of-jazz-in-hip-hop-samples/"],"caffeine":"ノンカフェイン","occasions":["夕暮れ","読書・休憩"],"ingredients":"エルダーフラワー、レモンバーベナ、レモングラス、オレンジピール、ラベンダー","subtitleEn":"Herbal Tea with Elderflower & Citrus","colors":["黄金"]},{"id":"74877433","title":"Stardust（スターダスト）","subtitle":"エルダーフラワーとベルガモット香るグリーンルイボスティー","url":"https://www.jtea.shop/items/74877433","image":"https://baseec-img-mng.akamaized.net/images/item/origin/55bd72179b4f375e23b0f4b7a382d8f7.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ロマンティック","ノスタルジック"],"tastes":["フローラル","柑橘","フルーティー","爽やか"],"reason":"琥珀にきらめく、余韻の時間。エルダーフラワーとベルガモット香るグリーンルイボスティー。","source":"https://www.jtea.shop/items/74877433","music":"Stardust / Hoagy Carmichael & Mitchell Parish （Inspired by Samara Joy)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜"],"ingredients":"グリーンルイボス（南アフリカ）、エルダーフラワー（ルーマニア）、ベルガモットピール（イタリア）","subtitleEn":"Green Rooibos with Elderflower & Bergamot","colors":["琥珀"]},{"id":"74855104","title":"Lotus Blossom（ロータス・ブロッサム）","subtitle":"蓮の花が香る和紅茶と緑茶","url":"https://www.jtea.shop/items/74855104","image":"https://baseec-img-mng.akamaized.net/images/item/origin/9f355ffabedfd70dd9aff972a7bf9ae0.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["おだやか","華やか"],"tastes":["フローラル","甘やか"],"reason":"静寂の朝、蓮の香りがふわり。蓮の花が香る和紅茶と緑茶。","source":"https://www.jtea.shop/items/74855104","music":"Lotus Blossom / Kenny Dorham （Inspired by Kenny Dorham)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","読書・休憩"],"ingredients":"紅茶（宮崎県、熊本県）、緑茶（ベトナム）","subtitleEn":"Japanese Black & Green Tea with Lotus","colors":["伽羅"]},{"id":"59618953","title":"What A Wonderful World（この素晴らしき世界）","subtitle":"カモミール香るまろやかなほうじ茶","url":"https://www.jtea.shop/items/59618953","image":"https://baseec-img-mng.akamaized.net/images/item/origin/074acb02557a55449224e092ae5e4c98.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["おだやか","ノスタルジック"],"tastes":["フローラル","甘やか","香ばしい"],"reason":"柔らかく、まぁるい味わいの一杯。カモミール香るまろやかなほうじ茶。","source":"https://www.jtea.shop/items/59618953","music":"What A Wonderful World （ジャズの名スタンダードとして世界中で愛されるナンバー）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、ジャーマンカモミール（エジプト）","subtitleEn":"Mellow Hojicha with Chamomile","colors":["伽羅"]},{"id":"82692352","title":"Caravan（キャラバン）","subtitle":"花とスパイスが香る白茶","url":"https://www.jtea.shop/items/82692352","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c8a2c093d1d2f9cc48882df02fd38eed.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ボサノヴァ／ラテン"],"moods":["情熱的","華やか"],"tastes":["フローラル","フルーティー","スパイス"],"reason":"風が砂を運び、星が瞬く夜の帳。花とスパイスが香る白茶。","source":"https://www.jtea.shop/items/82692352","music":"Caravan/ Duke Ellington & Juan Tizol （Inspired by Akane Nakajima)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"白牡丹（中国）、シナモン、ピンクペッパー、マリーゴールド、ハイビスカス","subtitleEn":"White Tea with Flowers & Spices","colors":["紅"]},{"id":"52982196","title":"Dolphin Dance（ドルフィン・ダンス）","subtitle":"黒文字とミント香るハーブティー","url":"https://www.jtea.shop/items/52982196","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3deba578b8dda9d35105c6c68fed75c4.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["おだやか","洗練"],"tastes":["フルーティー","爽やか"],"reason":"深い夜、波間の香りが漂う。黒文字とミント香るハーブティー。","source":"https://www.jtea.shop/items/52982196","music":"Dolphin Dance / Herbie Hancock （Inspired by Ahmad Jamal Trio)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜","読書・休憩"],"ingredients":"ストロベリーリーフ（ブルガリア）、ジュニパーベリー（ブルガリア）、 バタフライピー（ラオス）、黒文字（島根県）、スペアミント（エジプト）","subtitleEn":"Herbal Tea with Kuromoji & Mint","colors":["瑠璃"]},{"id":"40323964","title":"Blue Train（ブルー・トレイン）","subtitle":"黒豆とハトムギの香ばしいほうじ茶","url":"https://www.jtea.shop/items/40323964","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b19ab4069e610c3b0f41715ebd9e06eb.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1100,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","軽やか"],"tastes":["柑橘","甘やか","香ばしい"],"reason":"昼と夜の間を走り抜ける、やさしい時間。黒豆とハトムギの香ばしいほうじ茶。","source":"https://www.jtea.shop/items/40323964","music":"Blue Train / John Coltrane （Inspired by John Coltrane)","confidence":"medium","metadataSources":["https://www.johncoltrane.com/biography/"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"ほうじ茶、ハトムギ、黒豆、レモンバーム","subtitleEn":"Roasted Green Tea with Black Soybean & Job’s Tears","colors":["伽羅"]},{"id":"59617030","title":"Moonlight Serenade（ムーンライトセレナーデ）","subtitle":"バニラとラベンダー香るアッサム紅茶","url":"https://www.jtea.shop/items/59617030","image":"https://baseec-img-mng.akamaized.net/images/item/origin/9c4fffe62b9c9ea9f0d2aa9341adbb6d.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","甘やか"],"reason":"月夜に香る、深い静けさ。バニラとラベンダー香るアッサム紅茶。","source":"https://www.jtea.shop/items/59617030","music":"Moonlight Serenade / Glenn Miller （Inspired by Lisa Ono)","confidence":"medium","metadataSources":["https://blogs.loc.gov/nls-music-notes/2018/03/immortal-swing-the-music-of-glenn-miller/"],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"紅茶（インド）、バニラビーンズ（パプアニューギニア）、ラベンダー（アルバニア）","subtitleEn":"Assam Black Tea with Vanilla & Lavender","colors":["伽羅"]},{"id":"59619007","title":"Lady Bird（レディバード）","subtitle":"華やかな香りの烏龍茶＆紅茶","url":"https://www.jtea.shop/items/59619007","image":"https://baseec-img-mng.akamaized.net/images/item/origin/69955ec18d4596a075ebb54a980648e6.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["軽やか","洗練"],"tastes":["深いコク"],"reason":"都会の空気が香る、軽やかな一杯。華やかな香りの烏龍茶＆紅茶。","source":"https://www.jtea.shop/items/59619007","music":"Lady Bird / Ted Dameron （Inspired by Chet Baker)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"青茶（中国）、紅茶（インド／中国）","subtitleEn":"Aromatic Oolong & Black Tea","colors":["琥珀"]},{"id":"59618968","title":"As Time Goes By（時のたつまま）","subtitle":"2種類のミント香るほうじ茶","url":"https://www.jtea.shop/items/59618968","image":"https://baseec-img-mng.akamaized.net/images/item/origin/db6cbd394ced54d88485f0acf5fad225.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["爽やか","甘やか","香ばしい"],"reason":"移ろう時間を、やさしく抱きしめる。2種類のミント香るほうじ茶。","source":"https://www.jtea.shop/items/59618968","music":"As Time Goes By / Herman Hupfeld （Inspired by Viktoria Tolstoy,Liro Rantala)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、スペアミント（エジプト）、ペパーミント（エジプト）","subtitleEn":"Hojicha with Two Mints","colors":["伽羅"]},{"id":"59618983","title":"Que Sera, Sera（ケセラセラ）","subtitle":"柑橘とハーブが香る白茶","url":"https://www.jtea.shop/items/59618983","image":"https://baseec-img-mng.akamaized.net/images/item/origin/cdc5e19c4b441c7bcb42c59d9eb52440.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2000,"soldOut":false,"genres":["ポップス／映画音楽","ワルツ／クラシック"],"moods":["軽やか","ノスタルジック"],"tastes":["柑橘","爽やか"],"reason":"柑橘と風が、やさしく流れる。柑橘とハーブが香る白茶。","source":"https://www.jtea.shop/items/59618983","music":"Que Sera, Sera / Jay Livingston （Inspired by Malene Mortensen)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"白牡丹（中国）、ベルガモットピール（イタリア）、オレンジピール（タンザニア）、レモンバーム（オーストリア）、レモングラス（エジプト）","subtitleEn":"White Tea with Citrus & Herbs","colors":[]},{"id":"44795718","title":"If I’m Lucky（イフアイムラッキー）","subtitle":"ミントと花々が香る青いハーブティー","url":"https://www.jtea.shop/items/44795718","image":"https://baseec-img-mng.akamaized.net/images/item/origin/8b5f63126ae61aeb899abb64e23706c8.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","軽やか"],"tastes":["フローラル","柑橘","爽やか"],"reason":"風を纏うような、清らかなひととき。ミントと花々が香る青いハーブティー。","source":"https://www.jtea.shop/items/44795718","music":"If I’m Lucky / Josef Myrow （Inspired by Stacey Kent)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["朝・午前","午後"],"ingredients":"バタフライピー（ラオス）、ペパーミント（エジプト）、 レモングラス（エジプト）、ラベンダー（アルバニア）、エルダーフラワー（ルーマニア）","subtitleEn":"Blue Herbal Tea with Mint & Flowers","colors":["瑠璃"]},{"id":"24172715","title":"Smile（スマイル）","subtitle":"花と果実の甘酸っぱいハーブティー","url":"https://www.jtea.shop/items/24172715","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b362283314e01bec3b25d8b06123631c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["軽やか","ノスタルジック"],"tastes":["フローラル","柑橘","フルーティー","甘やか"],"reason":"軽やかな香りが、笑顔を呼ぶ。花と果実の甘酸っぱいハーブティー。","source":"https://www.jtea.shop/items/24172715","music":"Smile / Charles Chaplin （Inspired by Madeleine Peyroux)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"ローズヒップ（チリ）、ストロベリーリーフ（ブルガリア）、 ハイビスカス（エジプト）、ローズペタル（モロッコ）、オレンジピール（タンザニア）","subtitleEn":"Sweet-Tart Herbal Tea with Flowers & Fruit","colors":["紅"]},{"id":"24172792","title":"Good Morning（グッドモーニング）","subtitle":"ミントとローズマリー香る紅茶","url":"https://www.jtea.shop/items/24172792","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a678d4ced6a2ee383bd11072ff19af2a.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽"],"moods":["軽やか","華やか"],"tastes":["フローラル","柑橘","爽やか"],"reason":"朝の光を、ゆっくりと。ミントとローズマリー香る紅茶。","source":"https://www.jtea.shop/items/24172792","music":"Good Morning / Nacio Herb Brown （Inspired by Kei Kobayashi)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩","リフレッシュ"],"ingredients":"紅茶（インド）、ペパーミント（エジプト）、ローズマリー（アルバニア）、オレンジピール（タンザニア）、ラベンダー（アルバニア）","subtitleEn":"Black Tea with Mint & Rosemary","colors":["伽羅"]},{"id":"82692388","title":"True Blue（トゥルー・ブルー）","subtitle":"岡山産黒豆とハトムギのブレンドティー","url":"https://www.jtea.shop/items/82692388","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6ebae4ae5619d9596d2a26060f2e9a83.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","軽やか"],"tastes":["柑橘","爽やか","香ばしい"],"reason":"香りが巡り、静かな時間を紡ぐ。岡山産黒豆とハトムギのブレンドティー。","source":"https://www.jtea.shop/items/82692388","music":"True Blue / Tina Brooks （Inspired by Tina Brooks)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","食事・お菓子"],"ingredients":"黒豆（岡山県）、ハトムギ、ダンデライオン、レモングラス、バタフライピー","subtitleEn":"Black Soybean & Job’s Tears Blend from Okayama","colors":["瑠璃"]},{"id":"59618976","title":"Yesterdays（イエスタデイズ）","subtitle":"ミント香る深蒸し緑茶","url":"https://www.jtea.shop/items/59618976","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0bb76912094f0491cf15b333307eb168.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ノスタルジック","洗練"],"tastes":["爽やか"],"reason":"風が、ふたたび通り抜けるように。ミント香る深蒸し緑茶。","source":"https://www.jtea.shop/items/59618976","music":"Yesterdays / Jerome Kern （Inspired by Jimmy Raney)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後"],"ingredients":"緑茶（静岡県）、ペパーミント（エジプト）、スペアミント（エジプト）","subtitleEn":"Deep-Steamed Green Tea with Mint","colors":["黄金"]},{"id":"44788992","title":"Triste（トリスチ）","subtitle":"ミントとベルガモット香るルイボスティー","url":"https://www.jtea.shop/items/44788992","image":"https://baseec-img-mng.akamaized.net/images/item/origin/7d236547558d216d3def9b13402350b8.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","おだやか"],"tastes":["柑橘","爽やか"],"reason":"涼やかな風に、思いがそっと寄り添う。ミントとベルガモット香るルイボスティー。","source":"https://www.jtea.shop/items/44788992","music":"Triste / Antonio Carlos Jobim （Inspired by JAZZPARADISE)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ"],"ingredients":"ルイボス（南アフリカ）、ペパーミント（エジプト）、 ベルガモットピール（イタリア）","subtitleEn":"Rooibos Tea with Mint & Bergamot","colors":["山吹"]},{"id":"44457426","title":"Vishnja（ヴィシュニャ）","subtitle":"果実を思わせる芳醇なブレンド烏龍茶","url":"https://www.jtea.shop/items/44457426","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d503b52878a42b9cd907ac32a3d9a59e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2100,"soldOut":false,"genres":[],"moods":["ノスタルジック","おだやか"],"tastes":["フルーティー","甘やか","深いコク"],"reason":"深い余韻が、静かな午後を飾る。果実を思わせる芳醇なブレンド烏龍茶。","source":"https://www.jtea.shop/items/44457426","music":"Vishnja / Traditional, author unknown （Inspired by Elina Duni)","confidence":"unclassified","metadataSources":["https://ecmrecords.com/product/partir-elina-duni/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"烏龍茶（台湾・中国）","subtitleEn":"Rich Oolong with Fruit-Like Notes","colors":["伽羅"]},{"id":"59616980","title":"Giant Steps（ジャイアント・ステップス）","subtitle":"コク深い3産地のブレンド紅茶","url":"https://www.jtea.shop/items/59616980","image":"https://baseec-img-mng.akamaized.net/images/item/origin/96f3388c1a562db4127bd13d2a8bc8e9.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["甘やか","深いコク"],"reason":"軽やかな一歩がリズムになる。コク深い3産地のブレンド紅茶。","source":"https://www.jtea.shop/items/59616980","music":"Giant Steps / John Coltrane （Inspired by John Coltrane)","confidence":"medium","metadataSources":["https://www.johncoltrane.com/biography/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩","リフレッシュ"],"ingredients":"紅茶（スリランカ、インド、ケニア）","subtitleEn":"Rich Black Tea Blend from Three Origins","colors":["伽羅"]},{"id":"52979530","title":"Green Heart（グリーンハート）","subtitle":"カモミールとミントのハーブティー","url":"https://www.jtea.shop/items/52979530","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3e81a64b5380bf507e8872bb960b6480.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["軽やか","おだやか"],"tastes":["フローラル","爽やか"],"reason":"みずみずしい風が、心を透き通らせる。カモミールとミントのハーブティー。","source":"https://www.jtea.shop/items/52979530","music":"Green Heart / Glimlip （Inspired by Glimlip, Yasper, Louk)","confidence":"medium","metadataSources":["https://glimlip.bandcamp.com/track/green-heart"],"caffeine":"ノンカフェイン","occasions":["午後","読書・休憩"],"ingredients":"カモミール（エジプト）、ペパーミント（エジプト）、 バタフライピー（ラオス）、マジョラム（エジプト）、ローズマリー（アルバニア）","subtitleEn":"Herbal Tea with Chamomile & Mint","colors":["萌葱"]},{"id":"44457202","title":"Peace（ピース）","subtitle":"シナモンと花々が香るほうじ茶","url":"https://www.jtea.shop/items/44457202","image":"https://baseec-img-mng.akamaized.net/images/item/origin/54a530a7062a0b55a6ba17e4bc0aa33c.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","バラード"],"moods":["おだやか","洗練"],"tastes":["フローラル","フルーティー","スパイス","甘やか","香ばしい"],"reason":"風がそっと止まる、静かな午後。シナモンと花々が香るほうじ茶。","source":"https://www.jtea.shop/items/44457202","music":"Peace / Horace Silver （Inspired by Horace Silver)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、ローズヒップ（チリ）、リコリス（中国）、シナモン（スリランカ）、エルダーフラワー（ルーマニア）","subtitleEn":"Hojicha with Cinnamon & Flowers","colors":["伽羅"]},{"id":"52979642","title":"Cleopatra’s Dream（クレオパトラの夢）","subtitle":"ローズとカルダモン香るスパイス紅茶","url":"https://www.jtea.shop/items/52979642","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6400308d5aa5b85157859df699e6eb62.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","華やか"],"tastes":["フローラル","スパイス","甘やか","深いコク"],"reason":"気高さと神秘が、静けさを誘う。ローズとカルダモン香るスパイス紅茶。","source":"https://www.jtea.shop/items/52979642","music":"Cleopatra’s Dream / Bud Powell （Inspired by Hank Jones,The Great JAZZ Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（スリランカ）、カルダモン（グアテマラ）、ローズペタル（モロッコ）、シナモン（スリランカ）、ジンジャースライス（ベトナム）","subtitleEn":"Spiced Black Tea with Rose & Cardamom","colors":["琥珀"]},{"id":"52982159","title":"Tenderly（テンダリー）","subtitle":"ローズとローズマリー香る紅茶","url":"https://www.jtea.shop/items/52982159","image":"https://baseec-img-mng.akamaized.net/images/item/origin/da8a7a64e4c6534063ad90b18e7bfd4b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル"],"reason":"優しく、やわらかに心がほどける。ローズとローズマリー香る紅茶。","source":"https://www.jtea.shop/items/52982159","music":"Tenderly / Walter Gross （Inspired by Salena Jones)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（ケニア）、ローズペタル（モロッコ）、ローズマリー（アルバニア）","subtitleEn":"Black Tea with Rose & Rosemary","colors":["伽羅"]},{"id":"110183372","title":"Smoke Rings（スモーク・リングス）","subtitle":"バニラとクローブ香る紅茶＆烏龍茶","url":"https://www.jtea.shop/items/110183372","image":"https://baseec-img-mng.akamaized.net/images/item/origin/476ddff58702f28ec0eaf07348dd8037.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ノスタルジック","洗練"],"tastes":["スパイス","甘やか","深いコク"],"reason":"煙の輪が、空気に溶けるように。バニラとクローブ香る紅茶＆烏龍茶。","source":"https://www.jtea.shop/items/110183372","music":"Smoke Rings （1932年に発表され、スウィング時代のビッグバンドでも親しまれた一曲）","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（台湾）、烏龍茶（中国）、バニラビーンズ（パプアニューギニア）、クローブ","subtitleEn":"Black & Oolong Tea with Vanilla & Clove","colors":["伽羅"]},{"id":"82692347","title":"Night in Tunisia（チュニジアの夜）","subtitle":"ココナッツとミント香る白茶","url":"https://www.jtea.shop/items/82692347","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3a34f5736d312bc446eaa8e62f9fcb9f.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ボサノヴァ／ラテン"],"moods":["情熱的","洗練"],"tastes":["爽やか","甘やか"],"reason":"砂漠の夜風が、静かに香る。ココナッツとミント香る白茶。","source":"https://www.jtea.shop/items/82692347","music":"Night in Tunisia / Dizzy Gillespie & Frank Paparelli （Inspired by Dizzy Gillespie )","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"白牡丹（中国）、ココナッツ、ペパーミント、スペアミント、バタフライピー","subtitleEn":"White Tea with Coconut & Mint","colors":["瑠璃"]},{"id":"44793002","title":"Tea for Two（ティー・フォー・トゥー）","subtitle":"ジャスミンとカルダモン香る緑茶","url":"https://www.jtea.shop/items/44793002","image":"https://baseec-img-mng.akamaized.net/images/item/origin/37920e68de1dc1f4ec2ac3efd6580d9f.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル","柑橘","スパイス","爽やか"],"reason":"ふたりだけの時間を、静かに。ジャスミンとカルダモン香る緑茶。","source":"https://www.jtea.shop/items/44793002","music":"Tea for Two / Vincent Youmans （Inspired by Sarah McKenzie)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","午後","食事・お菓子"],"ingredients":"ジャスミン茶（中国）、緑茶(宮崎県)、カルダモン、レモングラス(エジプト)","subtitleEn":"Green Tea with Jasmine & Cardamom","colors":["琥珀"]},{"id":"82692368","title":"Take Off（テイクオフ）","subtitle":"カカオとココナッツ香るプーアル茶","url":"https://www.jtea.shop/items/82692368","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b4f792c07ebdbbf8b1fa8fefb1af1248.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["甘やか","深いコク"],"reason":"風を受けて、香りが羽ばたく。カカオとココナッツ香るプーアル茶。","source":"https://www.jtea.shop/items/82692368","music":"Take Off / Miles Davis （Inspired by Miles Davis Quartet)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","夜"],"ingredients":"プーアル茶（中国）、カカオニブ、ココナッツ","subtitleEn":"Pu-erh Tea with Cacao & Coconut","colors":["伽羅"]},{"id":"40323593","title":"In The Mood（イン・ザ・ムード）","subtitle":"ネパールと中国のブレンド紅茶","url":"https://www.jtea.shop/items/40323593","image":"https://baseec-img-mng.akamaized.net/images/item/origin/1870ef6f40073adf3470f67c32d22452.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["華やか","軽やか"],"tastes":["深いコク"],"reason":"華やかなリズムが、香りの波となる。ネパールと中国のブレンド紅茶。","source":"https://www.jtea.shop/items/40323593","music":"In The Mood / Glenn Miller （Inspired by Glenn Miller)","confidence":"medium","metadataSources":["https://blogs.loc.gov/nls-music-notes/2018/03/immortal-swing-the-music-of-glenn-miller/"],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（ネパール、中国）","subtitleEn":"Nepalese & Chinese Black Tea Blend","colors":["琥珀"]},{"id":"52979468","title":"The Shadow of Your Smile（イソシギ）","subtitle":"ジンジャーとミント香る紅茶","url":"https://www.jtea.shop/items/52979468","image":"https://baseec-img-mng.akamaized.net/images/item/origin/632dba3db3b4503b0f91a5b48c5a8d1b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["スパイス","爽やか","甘やか"],"reason":"すっきりとした風が、香りを運ぶ。ジンジャーとミント香る紅茶。","source":"https://www.jtea.shop/items/52979468","music":"The Shadow of Your Smile / Johnny Mandel （Inspired by Helen Merrill)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（ケニア）、ジンジャー（ベトナム）、ペパーミント（エジプト）","subtitleEn":"Black Tea with Ginger & Mint","colors":["琥珀"]},{"id":"52979541","title":"Skylark（スカイラーク）","subtitle":"柑橘とカルダモン香るハーブティー","url":"https://www.jtea.shop/items/52979541","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3dfa796c3f81bade266ee39efe05b876.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","華やか"],"tastes":["柑橘","スパイス","爽やか"],"reason":"ひばりが舞う、その一瞬を。柑橘とカルダモン香るハーブティー。","source":"https://www.jtea.shop/items/52979541","music":"Skylark / Hoagy Carmichael （Inspired by Chet Baker,Philip Catherine)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","読書・休憩"],"ingredients":"レモングラス（エジプト）、レモンバーム（オーストリア）、 バタフライピー（ラオス）、レモンバーベナ（トルコ）、カルダモン（グアテマラ）","subtitleEn":"Herbal Tea with Citrus & Cardamom","colors":["瑠璃"]},{"id":"44789442","title":"Cloudy Morning（クラウディモーニング）","subtitle":"ローズとヒース香るグリーンルイボスティー","url":"https://www.jtea.shop/items/44789442","image":"https://baseec-img-mng.akamaized.net/images/item/origin/0bbfa06da49693ee301ed293b622ae05.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","軽やか"],"tastes":["フローラル","甘やか"],"reason":"朝の空がゆっくり晴れていくように。ローズとヒース香るグリーンルイボスティー。","source":"https://www.jtea.shop/items/44789442","music":"Cloudy Morning / Marvin Fisher （Inspired by Diana Panton)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["朝・午前"],"ingredients":"グリーンルイボス（南アフリカ）、ローズペタル（モロッコ）、ヒース（ポーランド）","subtitleEn":"Green Rooibos with Rose & Heather","colors":[]},{"id":"44794217","title":"Desperado（デスペラード）","subtitle":"ジンジャー香るブレンド紅茶","url":"https://www.jtea.shop/items/44794217","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ffd72d65e1e5a40ccd1708f7f05e6b93.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["スパイス","爽やか","甘やか"],"reason":"黄昏の風が、香りを運ぶ。ジンジャー香るブレンド紅茶。","source":"https://www.jtea.shop/items/44794217","music":"Desperado / Glenn Frey / Don Henley （Inspired by Diana Krall)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（ケニア、インド）、ジンジャースライス（ベトナム）","subtitleEn":"Black Tea Blend with Ginger","colors":["琥珀"]},{"id":"23677307","title":"Garota de Ipanema（イパネマの娘）","subtitle":"カモミールとミント香る紅茶","url":"https://www.jtea.shop/items/23677307","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ca4e00fddb465bc801f1cda7d0a6cc6a.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","華やか"],"tastes":["フローラル","スパイス","爽やか","甘やか"],"reason":"太陽が海を照らすように、香りがふんわりと。カモミールとミント香る紅茶。","source":"https://www.jtea.shop/items/23677307","music":"Garota de Ipanema / Jobim Antonio Carlos （Inspired by Hellen Merrill)","confidence":"medium","metadataSources":["https://store.ververecords.com/products/stan-getz-joao-gilberto-getz-gilberto-essential-vinyl-series-lp"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"紅茶（ケニア）、カモミール（エジプト）、 ペパーミント（エジプト）、リコリス（中国）、ジンジャー（ベトナム）","subtitleEn":"Black Tea with Chamomile & Mint","colors":["琥珀"]},{"id":"52982144","title":"Confirmation（コンファメーション）","subtitle":"ローズマリーとミント香る紅茶","url":"https://www.jtea.shop/items/52982144","image":"https://baseec-img-mng.akamaized.net/images/item/origin/2e8411d84cf8ad8443c76b0b76ba09af.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1100,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["柑橘","爽やか"],"reason":"澄んだリズムが、香りに溶ける。ローズマリーとミント香る紅茶。","source":"https://www.jtea.shop/items/52982144","music":"Confirmation / Charlie Parker （Inspired by Charlie Parker)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（インド）、レモングラス（エジプト）、 ローズマリー（アルバニア）、ペパーミント（エジプト）","subtitleEn":"Black Tea with Rosemary & Mint","colors":["琥珀"]},{"id":"52979521","title":"Day By Day（デイバイデイ）","subtitle":"ローズヒップとハイビスカスの甘酸っぱい緑茶","url":"https://www.jtea.shop/items/52979521","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ea79cdd527eb9af00ad4dd41ffbcab51.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ボサノヴァ／ラテン"],"moods":["軽やか","おだやか"],"tastes":["フルーティー","爽やか","甘やか"],"reason":"ひと口ごとに、やさしい時間が流れる。ローズヒップとハイビスカスの甘酸っぱい緑茶。","source":"https://www.jtea.shop/items/52979521","music":"Day By Day / Axel Stordahl & Paul Weston （Inspired by Astrud Gilberto)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"緑茶（鹿児島）、ローズヒップ（チリ）、ハイビスカス（エジプト）","subtitleEn":"Sweet-Tart Green Tea with Rosehip & Hibiscus","colors":["紅"]},{"id":"79775304","title":"Up Above My Head（アップ・アバブ・マイ・ヘッド）","subtitle":"ゆずとベルガモット香る紅茶","url":"https://www.jtea.shop/items/79775304","image":"https://baseec-img-mng.akamaized.net/images/item/origin/4420f72159f0cab046ef0dd0c8a60aac.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ブルース／ソウル"],"moods":["情熱的","軽やか"],"tastes":["フローラル","柑橘","深いコク"],"reason":"柑橘と香りが、静かな陽だまりへと導く。ゆずとベルガモット香る紅茶。","source":"https://www.jtea.shop/items/79775304","music":"Up Above My Head / Sister Rosetta Tharpe (Inspired by Jazzmen Horn)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（中国）、ゆずピール（徳島県）、ベルガモットピール（イタリア）","subtitleEn":"Black Tea with Yuzu & Bergamot","colors":["伽羅"]},{"id":"52982134","title":"The Quota（ザ・クォータ）","subtitle":"ミントとクローブ香る紅茶","url":"https://www.jtea.shop/items/52982134","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a10cab421f1684b87f5b8ca4ab4c75b8.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["洗練","おだやか"],"tastes":["スパイス","爽やか"],"reason":"深い余韻が、そっと香り立つ。ミントとクローブ香る紅茶。","source":"https://www.jtea.shop/items/52982134","music":"The Quota / Jimmy Heath （Inspired by Red Garland)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"紅茶（インド）、ペパーミント（エジプト）、クローブ（インドネシア）","subtitleEn":"Black Tea with Mint & Clove","colors":["琥珀"]},{"id":"82692385","title":"Fuego（フュエゴ）","subtitle":"ジュニパーベリー香るかぶせ茶","url":"https://www.jtea.shop/items/82692385","image":"https://baseec-img-mng.akamaized.net/images/item/origin/88df5f81e420f148fdf000ac9041f362.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["フルーティー","爽やか","甘やか"],"reason":"煌めく風のように、香りが走る。ジュニパーベリー香るかぶせ茶。","source":"https://www.jtea.shop/items/82692385","music":"Fuego / Donald Byrd （Inspired by Donald Byrd)","confidence":"medium","metadataSources":["https://www.bluenote.com/artist/donald-byrd/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"かぶせ緑茶、ジュニパーベリー","subtitleEn":"Shaded Green Tea with Juniper Berry","colors":["萌葱"]},{"id":"79928745","title":"Cherokee（チェロキー）","subtitle":"バニラとベルガモット香るアッサム紅茶","url":"https://www.jtea.shop/items/79928745","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d7f818591aa9f0107395d164afca5ab7.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ビバップ／モダン・ジャズ"],"moods":["情熱的","軽やか"],"tastes":["柑橘","爽やか","甘やか"],"reason":"軽やかなリズムが、香りに溶けて。バニラとベルガモット香るアッサム紅茶。","source":"https://www.jtea.shop/items/79928745","music":"Cherokee / Ray Noble （Inspired by Bud Powell)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"紅茶（インド）、バニラビーンズ（パプアニューギニア）、ベルガモットピール（イタリア）","subtitleEn":"Assam Black Tea with Vanilla & Bergamot","colors":["琥珀"]},{"id":"40323927","title":"Moon River（ムーンリバー）","subtitle":"マジョラムとジンジャー香るハーブティー","url":"https://www.jtea.shop/items/40323927","image":"https://baseec-img-mng.akamaized.net/images/item/origin/272085bd0ed7eadfa4a4b2ccd72be173.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ポップス／映画音楽","バラード","ワルツ／クラシック"],"moods":["おだやか","ロマンティック"],"tastes":["柑橘","スパイス","甘やか"],"reason":"月の光が、こころの川を渡る。マジョラムとジンジャー香るハーブティー。","source":"https://www.jtea.shop/items/40323927","music":"Moon River （映画『ティファニーで朝食を』の主題歌として世界的に愛される名曲／作曲：Henry Mancini、作詞：Johnny Mercer） （Inspired by Nikki Yanofsky)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜","読書・休憩"],"ingredients":"マジョラム、ジンジャー、レモンバーベナ","subtitleEn":"Herbal Tea with Marjoram & Ginger","colors":["黄金"]},{"id":"52982107","title":"So Long（ソー・ロング）","subtitle":"柑橘とカルダモン香る紅茶","url":"https://www.jtea.shop/items/52982107","image":"https://baseec-img-mng.akamaized.net/images/item/origin/fad8af0bbf4853d6c625355a987a7117.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","軽やか"],"tastes":["柑橘","スパイス","爽やか","甘やか"],"reason":"柑橘の風が、気持ちをすっと整える。柑橘とカルダモン香る紅茶。","source":"https://www.jtea.shop/items/52982107","music":"So Long / Walter Donaldson （Inspired by Zoot Sims)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","リフレッシュ"],"ingredients":"紅茶（中国）、レモンバーム（オーストリア）、 オレンジピール（タンザニア）、レモングラス（エジプト）、カルダモン（グアテマラ）","subtitleEn":"Black Tea with Citrus & Cardamom","colors":["琥珀"]},{"id":"40323724","title":"Cheek to Cheek（チーク・トゥ・チーク）","subtitle":"カモミールとローズヒップのハーブティー","url":"https://www.jtea.shop/items/40323724","image":"https://baseec-img-mng.akamaized.net/images/item/origin/1d8409f69ed3b174ed54d93930fabe43.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","ポップス／映画音楽"],"moods":["華やか","軽やか"],"tastes":["フローラル","フルーティー","甘やか"],"reason":"幸せな気配が、ふわりと漂う。カモミールとローズヒップのハーブティー。","source":"https://www.jtea.shop/items/40323724","music":"Cheek to Cheek / Irving Berlin （Inspired by Aoi Teshima)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"カモミール（エジプト）、ローズヒップ（チリ）","subtitleEn":"Herbal Tea with Chamomile & Rosehip","colors":[]},{"id":"74851140","title":"Polka Dots and Moonbeams（ポルカ・ドッツ・アンド・ムーンビームス）","subtitle":"ミントとカカオ香る紅茶","url":"https://www.jtea.shop/items/74851140","image":"https://baseec-img-mng.akamaized.net/images/item/origin/54e50ba5b4d40f9fdc46c3254192214f.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","ロマンティック"],"tastes":["爽やか","甘やか","深いコク"],"reason":"月明かりの夜に、淡いときめきを。ミントとカカオ香る紅茶。","source":"https://www.jtea.shop/items/74851140","music":"Polka Dots and Moonbeams / Jimmy Van Heusen （Inspired by Chet Baker)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（中国）、カカオニブ（ペルー）、スペアミント（エジプト）、ペパーミント（エジプト）、バニラビーンズ（パプアニューギニア）","subtitleEn":"Black Tea with Mint & Cacao","colors":["伽羅"]},{"id":"74877111","title":"All of Me（オールオブミー）","subtitle":"黒豆とカモミールを重ねた和紅茶","url":"https://www.jtea.shop/items/74877111","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ac813ed257c1a8a67e880100a65ab957.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["軽やか","華やか"],"tastes":["フローラル","スパイス","甘やか","香ばしい"],"reason":"やさしさが、そっと香り立つ。黒豆とカモミールを重ねた和紅茶。","source":"https://www.jtea.shop/items/74877111","music":"All of Me / Gerald Marks & Seymour Simons （Inspired by Ella Fitzgerald)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"黒豆（北海道）、紅茶（宮崎県）、カモミール（エジプト）、 マリーゴールド（エジプト）、アニス（エジプト）","subtitleEn":"Japanese Black Tea with Black Soybean & Chamomile","colors":["琥珀"]},{"id":"79776926","title":"Speak Low（スピーク・ロウ）","subtitle":"杜仲葉とスパイスを重ねたほうじ茶","url":"https://www.jtea.shop/items/79776926","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d0bb1bbe01a478cc0b2fbed478e9f2a5.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["おだやか","洗練"],"tastes":["スパイス","香ばしい"],"reason":"静かな風が、暮らしの音を整える。杜仲葉とスパイスを重ねたほうじ茶。","source":"https://www.jtea.shop/items/79776926","music":"Speak Low / Kurt Weill （Inspired by Sarah Vaughan)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、杜仲葉（長野県）、カルダモン（グアテマラ）、シナモン（スリランカ）、桑の葉（島根県）","subtitleEn":"Hojicha with Eucommia Leaf & Spices","colors":["伽羅"]},{"id":"79776354","title":"Bird Of Beauty（バード・オブ・ビューティー）","subtitle":"カモミールと柑橘香るハーブティー","url":"https://www.jtea.shop/items/79776354","image":"https://baseec-img-mng.akamaized.net/images/item/origin/ff3c1acc2637c94ae952a63ddfeaa790.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["ブルース／ソウル","ボサノヴァ／ラテン"],"moods":["軽やか","華やか"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"風に乗って、香りがそっと羽ばたく。カモミールと柑橘香るハーブティー。","source":"https://www.jtea.shop/items/79776354","music":"Bird Of Beauty / Stevie Wonder （Inspired by Kurena Isghikawa)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"カモミール（エジプト）、レモンバーベナ（トルコ）、 レモングラス（エジプト）、マリーゴールド（エジプト）、ラベンダー（アルバニア）","subtitleEn":"Herbal Tea with Chamomile & Citrus","colors":["黄金"]},{"id":"79776769","title":"Unforgettable（アンフォゲッタブル）","subtitle":"カカオとスパイス香るほうじ茶","url":"https://www.jtea.shop/items/79776769","image":"https://baseec-img-mng.akamaized.net/images/item/origin/5a099d7ed2dd9938da4a2765fbe16492.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ロマンティック","ノスタルジック"],"tastes":["スパイス","甘やか","香ばしい","深いコク"],"reason":"忘れられない夜の香りが、ふわりと漂う。カカオとスパイス香るほうじ茶。","source":"https://www.jtea.shop/items/79776769","music":"Unforgettable / Irving Gordon （Inspired by Natalie Cole,Nat King Cole)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"ほうじ茶（静岡県）、カカオニブ（ペルー）、 ジンジャー（ベトナム）、ピンクペッパー（マダガスカル）、 クローブ（インドネシア）","subtitleEn":"Hojicha with Cacao & Spices","colors":["伽羅"]},{"id":"59616950","title":"Lullaby Of Birdland（バードランドの子守唄）","subtitle":"オレンジとカカオ香るアッサム紅茶","url":"https://www.jtea.shop/items/59616950","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a7e812a5fc32d0a8b968164b786e86a3.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["洗練","華やか"],"tastes":["柑橘","甘やか","深いコク"],"reason":"夜の気配をやさしく包む、深いひととき。オレンジとカカオ香るアッサム紅茶。","source":"https://www.jtea.shop/items/59616950","music":"Lullaby Of Birdland / George Shearing （Inspired by Janet Seidel)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"紅茶（インド）、オレンジピール（タンザニア）、 カカオニブ（ペルー）、ステビア（パラグアイ）","subtitleEn":"Assam Black Tea with Orange & Cacao","colors":["琥珀"]},{"id":"44787818","title":"Agua de Beber（アグア・ヂ・ベベール）","subtitle":"ジャスミンとローズが香る緑茶","url":"https://www.jtea.shop/items/44787818","image":"https://baseec-img-mng.akamaized.net/images/item/origin/f4a4c96a0410b67772d404dce1328621.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2300,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["おだやか","華やか"],"tastes":["フローラル","甘やか"],"reason":"茉莉と薔薇の香りが、ゆったりと漂う。ジャスミンとローズが香る緑茶。","source":"https://www.jtea.shop/items/44787818","music":"Agua de Beber / Antonio Carlos Jobim （Inspired by Astrud Gilberto)","confidence":"medium","metadataSources":["https://store.ververecords.com/collections/astrud-gilberto/products/great-women-of-song-astrud-gilberto-digital-album"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"茉莉龍珠（中国）、ローズペタル（モロッコ）","subtitleEn":"Green Tea with Jasmine & Rose","colors":[]},{"id":"74857203","title":"Don’t Know Why（ドント・ノー・ホワイ）","subtitle":"ミントとスパイス香る釜炒り緑茶","url":"https://www.jtea.shop/items/74857203","image":"https://baseec-img-mng.akamaized.net/images/item/origin/98cfde8720a712f2e86e95b833d82464.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["おだやか","軽やか"],"tastes":["スパイス","爽やか","甘やか"],"reason":"ふっと心が軽くなる、香りの旅へ。ミントとスパイス香る釜炒り緑茶。","source":"https://www.jtea.shop/items/74857203","music":"Don’t Know Why / Jesse Harris （Inspired by Norah Jones)","confidence":"medium","metadataSources":["https://www.grammy.com/news/phony-ppl-norah-jones-dont-know-why-cover-performance-video-reimagined/"],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"釜炒り緑茶（宮崎県）、スペアミント（エジプト）、 ジンジャー（ベトナム）、シナモン（スリランカ）、アニス（エジプト）","subtitleEn":"Pan-Fired Green Tea with Mint & Spices","colors":["萌葱"]},{"id":"163140757","title":"Nature Boy（ネイチャーボーイ）","subtitle":"蓮花緑茶とゆずを重ねたブレンドティー","url":"https://www.jtea.shop/items/163140757","image":"https://baseec-img-mng.akamaized.net/images/item/origin/3969f5402b65f7cd0e9dbed8377245ae.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["おだやか","洗練"],"tastes":["フローラル","柑橘"],"reason":"森の静けさに、光。蓮花緑茶とゆずを重ねたブレンドティー。","source":"https://www.jtea.shop/items/163140757","music":"Nature Boy / Eden Ahbez （Inspired by Katharine McPhee)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜"],"ingredients":"紅茶（インド）、蓮花緑茶（ベトナム）、ゆずピール（徳島県）、小豆（北海道）、黒いちじくの葉（岡山県）","subtitleEn":"Lotus Green Tea Blend with Yuzu","colors":["琥珀"]},{"id":"82022835","title":"Moanin’（モーニン）","subtitle":"軽やかな味わいのセイロン紅茶","url":"https://www.jtea.shop/items/82022835","image":"https://baseec-img-mng.akamaized.net/images/item/origin/68654d92367a248df152afe43f9838ea.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ブルース／ソウル"],"moods":["情熱的","軽やか"],"tastes":["爽やか"],"reason":"朝の気配が、やさしく立ち上る。軽やかな味わいのセイロン紅茶。","source":"https://www.jtea.shop/items/82022835","music":"Moanin’ / Bobby Timmons （Inspired by Art Blakey & The Jazz Messengers)","confidence":"medium","metadataSources":["https://shop.bluenote.com/products/moanin-blue-note-essentials-vinyl-lp?currency=USD"],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩"],"ingredients":"紅茶（スリランカ）","subtitleEn":"Light Ceylon Black Tea","colors":["琥珀"]},{"id":"82692373","title":"Mosaic（モザイク）","subtitle":"キャラウェイとミント香るプーアル茶","url":"https://www.jtea.shop/items/82692373","image":"https://baseec-img-mng.akamaized.net/images/item/origin/6dea946423ff52e7f5c474441e4f0154.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ビバップ／モダン・ジャズ"],"moods":["情熱的","洗練"],"tastes":["スパイス","爽やか","甘やか","深いコク"],"reason":"風が色を紡いで、香りが溶ける。キャラウェイとミント香るプーアル茶。","source":"https://www.jtea.shop/items/82692373","music":"/ Art Blakey & The Jazz Messengers （Inspired by Art Blakey & The Jazz Messengers)","confidence":"medium","metadataSources":["https://www.bluenote.com/art-blakey-at-100/"],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"プーアル茶（中国）、キャラウェイ、ペパーミント","subtitleEn":"Pu-erh Tea with Caraway & Mint","colors":["伽羅"]},{"id":"82692335","title":"Valse Hot（ヴァルス・ホット）","subtitle":"アップルとハイビスカスを重ねた和紅茶","url":"https://www.jtea.shop/items/82692335","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a60444dda1273aef7ebb347c1b0f4de2.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ワルツ／クラシック"],"moods":["軽やか","華やか"],"tastes":["柑橘","フルーティー","スパイス","爽やか","甘やか"],"reason":"夕暮れの風に、軽やかなリズムを。アップルとハイビスカスを重ねた和紅茶。","source":"https://www.jtea.shop/items/82692335","music":"Valse Hot / Sonny Rollins （Inspired by Tommy Flanagan Trio)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"紅茶（宮崎県）、ハイビスカス、レモングラス、アップルピース、ジンジャー","subtitleEn":"Japanese Black Tea with Apple & Hibiscus","colors":["紅"]},{"id":"82692337","title":"Let’s Fall in Love（レッツ・フォール・イン・ラブ）","subtitle":"パイナップルとミント香る鉄観音烏龍茶","url":"https://www.jtea.shop/items/82692337","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d11eda21186f2e5337128886a4ba0304.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["ロマンティック","軽やか"],"tastes":["フルーティー","爽やか","甘やか"],"reason":"恋のはじまりが、香りに溶ける。パイナップルとミント香る鉄観音烏龍茶。","source":"https://www.jtea.shop/items/82692337","music":"Let’s Fall in Love / Harold Arlen （Inspired by Ann Hampton Callaway)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","読書・休憩"],"ingredients":"鉄観音（中国）、ドライパイナップル、ペパーミント","subtitleEn":"Tieguanyin Oolong with Pineapple & Mint","colors":["黄金"]},{"id":"82692426","title":"Just Squeeze Me（ジャスト・スクイーズ・ミー）","subtitle":"アップルとシナモン香るルイボスティー","url":"https://www.jtea.shop/items/82692426","image":"https://baseec-img-mng.akamaized.net/images/item/origin/66b50692a846950015a61691f006a983.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1200,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["軽やか","華やか"],"tastes":["フローラル","フルーティー","スパイス","爽やか","甘やか"],"reason":"ほんのひと押しで、香りがふわりと。アップルとシナモン香るルイボスティー。","source":"https://www.jtea.shop/items/82692426","music":"Just Squeeze Me / Duke Ellington （Inspired by Kristin Berardi)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、アップルピース、ペパーミント、カモミール、シナモン","subtitleEn":"Rooibos Tea with Apple & Cinnamon","colors":["琥珀"]},{"id":"82692360","title":"Sleepless Night（スリープレス・ナイト）","subtitle":"果実とスパイスを重ねた白茶","url":"https://www.jtea.shop/items/82692360","image":"https://baseec-img-mng.akamaized.net/images/item/origin/342b77e3f9895d5d9dc51e802a683c71.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1700,"soldOut":false,"genres":["ポップス／映画音楽"],"moods":["おだやか","ロマンティック"],"tastes":["フルーティー","スパイス"],"reason":"夜を纏う、軽やかな香り。果実とスパイスを重ねた白茶。","source":"https://www.jtea.shop/items/82692360","music":"Sleepless Night / Norah Jones （Inspired by Norah Jones)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜"],"ingredients":"白牡丹（中国）、カルダモン、キャラウェイ、ハイビスカス、アップルピース、バタフライピー","subtitleEn":"White Tea with Fruit & Spices","colors":["紫"]},{"id":"82766147","title":"Round Midnight（ラウンド・ミッドナイト）","subtitle":"熊本和紅茶とネパール紅茶のブレンド","url":"https://www.jtea.shop/items/82766147","image":"https://baseec-img-mng.akamaized.net/images/item/origin/fbcc202625bf857ce49735c317d06867.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":2800,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","バラード"],"moods":["おだやか","洗練"],"tastes":["深いコク"],"reason":"真夜中の静けさを、丁寧に。熊本和紅茶とネパール紅茶のブレンド。","source":"https://www.jtea.shop/items/82766147","music":"’Round Midnight / Thelonious Monk （Inspired by Thelonious Monk)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"紅茶（熊本県、ネパール）","subtitleEn":"Kumamoto & Nepalese Black Tea Blend","colors":["琥珀"]},{"id":"82024035","title":"Lush Life（ラッシュライフ）","subtitle":"カカオとバニラ香るルイボスティー","url":"https://www.jtea.shop/items/82024035","image":"https://baseec-img-mng.akamaized.net/images/item/origin/35ac0a98653dfe106c3706fad9e061f5.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["洗練","ノスタルジック"],"tastes":["フルーティー","甘やか","深いコク"],"reason":"穏やかな日々を、深い香りとともに。カカオとバニラ香るルイボスティー。","source":"https://www.jtea.shop/items/82024035","music":"Lush Life / Billy Strayhorn （Inspired by Bobby Timmons)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夕暮れ","夜","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、カカオニブ、アップルピース、リコリス、バニラビーンズ","subtitleEn":"Rooibos Tea with Cacao & Vanilla","colors":["伽羅"]},{"id":"79775619","title":"Cyberspace Love（サイバースペースラブ）","subtitle":"ベルガモットとヒース香る緑茶","url":"https://www.jtea.shop/items/79775619","image":"https://baseec-img-mng.akamaized.net/images/item/origin/c42dd113c153ac7ce2db4e6779a15110.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["フュージョン／現代ジャズ","ブルース／ソウル"],"moods":["軽やか","洗練"],"tastes":["フローラル","柑橘","爽やか","甘やか"],"reason":"風にのせて、未来の記憶がふっと香る。ベルガモットとヒース香る緑茶。","source":"https://www.jtea.shop/items/79775619","music":"Cyberspace Love/ WONK （Inspired by WONK)","confidence":"medium","metadataSources":["https://www.tunecore.co.jp/artists/wonk?lang=en"],"caffeine":"カフェインを含む","occasions":["朝・午前","午後"],"ingredients":"緑茶（宮崎県、ベトナム）、ヒース（フランス）、ベルガモットピール（イタリア）","subtitleEn":"Green Tea with Bergamot & Heather","colors":["萌葱"]},{"id":"82692417","title":"Charade（シャレード）","subtitle":"バニラとベルガモット香るルイボスティー","url":"https://www.jtea.shop/items/82692417","image":"https://baseec-img-mng.akamaized.net/images/item/origin/d111948d548b1316310aef6765278b5b.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1600,"soldOut":false,"genres":["ポップス／映画音楽","ワルツ／クラシック"],"moods":["ノスタルジック","おだやか"],"tastes":["柑橘","爽やか","甘やか"],"reason":"甘くほろ苦い記憶が、香りに溶ける。バニラとベルガモット香るルイボスティー。","source":"https://www.jtea.shop/items/82692417","music":"Charade / Henry Mancini (Inspired by Karen Aoki)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夕暮れ","夜","読書・休憩","食事・お菓子"],"ingredients":"ルイボスティー（南アフリカ）、バニラビーンズ、ベルガモットピール","subtitleEn":"Rooibos Tea with Vanilla & Bergamot","colors":["山吹"]},{"id":"82692401","title":"Honeysuckle Rose（ハニーサックルローズ）","subtitle":"レモングラスとハイビスカスのハーブティー","url":"https://www.jtea.shop/items/82692401","image":"https://baseec-img-mng.akamaized.net/images/item/origin/92d72f32283492cb0e471f8959202ed2.png?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード"],"moods":["軽やか","華やか"],"tastes":["柑橘","フルーティー","爽やか","甘やか"],"reason":"甘酸っぱい光が、そっと広がる。レモングラスとハイビスカスのハーブティー。","source":"https://www.jtea.shop/items/82692401","music":"Honeysuckle Rose / Fats Waller （Inspired by akiko)","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"レモングラス（エジプト）、ハイビスカス、ステビア","subtitleEn":"Herbal Tea with Lemongrass & Hibiscus","colors":["紅"]},{"id":"82692381","title":"Morning Star（モーニングスター）","subtitle":"バニラ香るまろやかなかぶせ茶","url":"https://www.jtea.shop/items/82692381","image":"https://baseec-img-mng.akamaized.net/images/item/origin/bf71ce381be84539df4f9e13b2c52342.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":[],"moods":["おだやか","軽やか"],"tastes":["甘やか"],"reason":"朝露に光る、最初のひかり。バニラ香るまろやかなかぶせ茶。","source":"https://www.jtea.shop/items/82692381","music":"Morning Star / （Inspired by Nikki Yanofsky)","confidence":"unclassified","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前","読書・休憩"],"ingredients":"かぶせ茶、バニラビーンズ","subtitleEn":"Mellow Shaded Green Tea with Vanilla","colors":["萌葱"]},{"id":"82692438","title":"Sway（スウェイ）","subtitle":"バナナとカカオ香るルイボスティー","url":"https://www.jtea.shop/items/82692438","image":"https://baseec-img-mng.akamaized.net/images/item/origin/790bbec664139e77f62c524890a0e62e.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ボサノヴァ／ラテン"],"moods":["軽やか","華やか"],"tastes":["フルーティー","スパイス","甘やか","深いコク"],"reason":"甘いリズムが、風のように漂う。バナナとカカオ香るルイボスティー。","source":"https://www.jtea.shop/items/82692438","music":"Sway （1954年に英語詞が付けられ、ディーン・マーティンなどによって歌われたスタンダード。ラテンの香りを宿す名曲です。） （Inspired by Peter Cincotti)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"ルイボス（南アフリカ）、カカオニブ、ドライバナナ、 ダンデライオン、アップルピース、ピンクペッパー","subtitleEn":"Rooibos Tea with Banana & Cacao","colors":["山吹"]},{"id":"125165637","title":"Time After Time（タイムアフタータイム）","subtitle":"バニラ香る紅茶＆ほうじ茶","url":"https://www.jtea.shop/items/125165637","image":"https://static.thebase.in/img/shop/no_image.png","price":1500,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["甘やか","香ばしい","深いコク"],"reason":"記憶に寄り添い、香りがゆるやかにほどける。バニラ香る紅茶＆ほうじ茶。","source":"https://www.jtea.shop/items/125165637","music":"Time After Time / Jule Styne (Inspired by John Coltrane)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"紅茶（スリランカ、インド）、焙じ茶、バニラビーンズ、カモミール、フェヌグリーク","subtitleEn":"Black Tea & Hojicha with Vanilla","colors":["伽羅"]},{"id":"82085631","title":"Poor Butterfly（プア・バタフライ）","subtitle":"カモミールとゆず香るダージリン紅茶","url":"https://www.jtea.shop/items/82085631","image":"https://baseec-img-mng.akamaized.net/images/item/origin/299506ad54cc0f252530798d56cf7090.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1300,"soldOut":false,"genres":["スウィング／ジャズ・スタンダード","バラード"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","柑橘","甘やか"],"reason":"夕暮れの空を、そっと漂う。カモミールとゆず香るダージリン紅茶。","source":"https://www.jtea.shop/items/82085631","music":"Poor Butterfly / Raymond Hubbell （Inspired by Sarah Vaughan's)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["午後","夕暮れ"],"ingredients":"紅茶（インド）、カモミール、ゆずピール","subtitleEn":"Darjeeling Black Tea with Chamomile & Yuzu","colors":["琥珀"]},{"id":"82692408","title":"Looking Up（ルッキング・アップ）","subtitle":"ローズと果実のフルーツティー","url":"https://www.jtea.shop/items/82692408","image":"https://baseec-img-mng.akamaized.net/images/item/origin/a2ad45e05476142e440bd32b48c1aba3.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["フュージョン／現代ジャズ"],"moods":["情熱的","軽やか"],"tastes":["フローラル","フルーティー","甘やか"],"reason":"空を見上げる、その瞬間に。ローズと果実のフルーツティー。","source":"https://www.jtea.shop/items/82692408","music":"Looking Up / Michel Petrucciani （Inspired by Michel Petrucciani )","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後"],"ingredients":"ローズペタル（モロッコ）、アップルピース、 ドライパイナップル、ドライいちご、ハイビスカス、ステビア","subtitleEn":"Fruit Tea with Rose & Fruit","colors":["紅"]},{"id":"82692412","title":"My Way（マイウェイ）","subtitle":"倉敷産オリーブと黒豆のハーブティー","url":"https://www.jtea.shop/items/82692412","image":"https://baseec-img-mng.akamaized.net/images/item/origin/8db8c0ec044a11c1f01be7cd735f9ccb.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1800,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["情熱的","ノスタルジック"],"tastes":["柑橘","フルーティー","爽やか","香ばしい"],"reason":"想いを静かに歩む、澄んだ一杯。倉敷産オリーブと黒豆のハーブティー。","source":"https://www.jtea.shop/items/82692412","music":"My Way / Claude Fran?ois & Jacques Revaux （1969年にフランク・シナトラが歌い、多くのアーティストに歌い継がれる名曲。自分自身の歩みを思わせる深い旋律に寄り添ったブレンドです。）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["午後","夕暮れ","読書・休憩"],"ingredients":"オリーブの葉（岡山県倉敷市）、レモングラス、 ベルガモットピール、黒豆、ストロベリーリーフ","subtitleEn":"Herbal Tea with Kurashiki Olive & Black Soybean","colors":[]},{"id":"80836909","title":"Alfie（アルフィー）","subtitle":"ジンジャーとハーブ香る熟成茶＆烏龍茶","url":"https://www.jtea.shop/items/80836909","image":"https://baseec-img-mng.akamaized.net/images/item/origin/b0f3b97898b7243eee1fe7e9314e4742.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ポップス／映画音楽","バラード"],"moods":["おだやか","洗練"],"tastes":["柑橘","スパイス","爽やか","甘やか","深いコク"],"reason":"朝の光がそっと目を覚ますように。ジンジャーとハーブ香る熟成茶＆烏龍茶。","source":"https://www.jtea.shop/items/80836909","music":"Alfie / Burt Bacharach （Inspired by Fujii Kaze)","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["朝・午前"],"ingredients":"普洱茶（中国）、烏龍茶（中国）、レモングラス（エジプト）、 ジンジャー（ベトナム）、レモンバーム（オーストリア）","subtitleEn":"Aged Tea & Oolong with Ginger & Herbs","colors":["伽羅"]},{"id":"24173054","title":"Greensleeves（グリーンスリーブス）","subtitle":"ラベンダーとカモミール香るグリーンルイボスティー","url":"https://www.jtea.shop/items/24173054","image":"https://baseec-img-mng.akamaized.net/images/item/origin/678479afb0ed6b2812e93632e4f00666.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1400,"soldOut":false,"genres":["ワルツ／クラシック"],"moods":["ノスタルジック","おだやか"],"tastes":["フローラル","フルーティー","甘やか"],"reason":"古き旋律が、やさしい香りと溶け合う。ラベンダーとカモミール香るグリーンルイボスティー。","source":"https://www.jtea.shop/items/24173054","music":"Greensleeves （イングランドの民謡として長く親しまれ、どこか懐かしい情感を湛える旋律）","confidence":"medium","metadataSources":[],"caffeine":"ノンカフェイン","occasions":["夜","読書・休憩"],"ingredients":"グリーンルイボス（南アフリカ）、ラベンダー（アルバニア）、 カモミール（エジプト）、ストロベリーリーフ（ブルガリア）、 ラズベリーリーフ（アルバニア）","subtitleEn":"Green Rooibos with Lavender & Chamomile","colors":[]},{"id":"59619044","title":"Waltz for Debby（ワルツ・フォー・デビー）","subtitle":"花々が香る台湾烏龍茶","url":"https://www.jtea.shop/items/59619044","image":"https://baseec-img-mng.akamaized.net/images/item/origin/cba576620fd6d58684ad6138bf777773.jpg?imformat=generic&q=90&im=Resize,width=500,type=normal","price":1500,"soldOut":false,"genres":["ビバップ／モダン・ジャズ","ワルツ／クラシック"],"moods":["おだやか","ロマンティック"],"tastes":["フローラル"],"reason":"ゆったりと、心がほどける夜へ。花々が香る台湾烏龍茶。","source":"https://www.jtea.shop/items/59619044","music":"Waltz for Debby","confidence":"medium","metadataSources":[],"caffeine":"カフェインを含む","occasions":["夜","読書・休憩"],"ingredients":"青茶（台湾）、リンデン（ブルガリア）、ローズペタル（モロッコ）、マリーゴールド（エジプト）、ラベンダー（アルバニア）","subtitleEn":"Taiwanese Oolong with Flowers","colors":[]}];
  const path = jtNativePath(location.pathname).replace(/\/+$/, '') || '/';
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
  // Exclude Time After Time while the owner has unpublished it pending an actual product photo.
  const unpublishedUntilPhoto = new Set(['125165637']);
  const valid = DATA.filter(x => !unpublishedUntilPhoto.has(String(x.id)) && /^\d+$/.test(String(x.id)) && x.title && /^https:\/\/www\.jtea\.shop\/items\/\d+\/?$/.test(x.url));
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
/* JAZZ & TEA — Discovery collection: native shop styling, bilingual, no global overrides. */
.jt-home-cup[hidden],.jt-finder-related[hidden]{display:none!important}
.jt-home-cup{width:calc(100% - 8%);max-width:1200px;margin:0 auto!important;padding:24px 0;display:grid;grid-template-columns:minmax(128px,.75fr) minmax(110px,.75fr) minmax(0,1.5fr) auto;gap:22px;align-items:center;text-align:left;border-bottom:1px solid rgba(128,104,49,.30);font-family:var(--jt-polish-serif)!important;color:var(--jt-polish-ink)}
.jt-home-cup *,.jt-discovery-card *,.jt-discovery-page *,.jt-native-discovery-card .jt-favourite-note,.jt-product-discovery *{box-sizing:border-box}
.jt-cup-intro{text-align:center}.jt-cup-intro .jt-polish-heading{margin:0!important;padding:0!important}.jt-cup-intro .jt-polish-heading .jt-polish-jp{font-size:22px!important;line-height:1.45!important}.jt-cup-intro .jt-polish-heading:after{display:none!important}
.jt-cup-context{margin:6px 0 0!important;font:400 12px/1.5 var(--jt-polish-serif)!important;color:var(--jt-polish-gold)!important}.jt-cup-context span{display:block}.jt-cup-context .jt-finder-en{font-size:11px}
.jt-cup-photo{display:block!important;min-width:0}.jt-cup-photo img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:4px}
.jt-cup-info{min-width:0;display:grid;gap:2px;text-align:left}.jt-cup-info .jt-finder-name{font-size:21px!important}.jt-cup-info .jt-finder-subtitle{margin-top:4px!important}.jt-cup-info .jt-finder-subtitle-en{margin:0!important}.jt-home-cup .jt-polish-cta{margin:0!important;padding:10px 17px!important;white-space:normal!important;text-align:center;font-size:13px!important;max-width:240px}
.jt-discovery-card,.jt-native-discovery-card{position:relative;min-width:0}.jt-discovery-card{display:flex;flex-direction:column;height:100%;text-align:left;gap:0}
.jt-native-discovery-card .jt-favourite-note,.jt-discovery-card .jt-favourite-note{position:absolute!important;inset:7px 7px auto auto!important;width:44px!important;height:44px!important;display:grid!important;place-items:center;z-index:4;padding:0!important;margin:0!important;background:transparent!important;border:0!important;border-radius:2px!important;color:#826b3e!important;box-shadow:none!important;cursor:pointer;isolation:isolate;appearance:none;-webkit-tap-highlight-color:transparent}
.jt-favourite-note::before{content:'';inset:7px;position:absolute;z-index:-1;background:rgba(250,247,240,.82);border:1px solid rgba(143,117,67,.40);border-radius:50%;box-shadow:none;transition:background .18s,border-color .18s}.jt-favourite-note svg{display:block;width:20px;height:20px;overflow:visible;pointer-events:none;fill:none;stroke:currentColor;stroke-width:1.23;stroke-linecap:round;stroke-linejoin:round}.jt-favourite-note[aria-pressed=true]{color:#5e4822!important}.jt-favourite-note[aria-pressed=true]::before{background:linear-gradient(145deg,#e9dcb9,#d3bd88);border-color:#ad9361;box-shadow:none}.jt-favourite-note[aria-pressed=true] .jt-note-head{fill:currentColor}.jt-favourite-note:hover::before{border-color:#ab905a}.jt-favourite-note:focus-visible::before{outline:2px solid #8f7341;outline-offset:2px}
.jt-discovery-actions{display:flex;gap:7px;flex-wrap:wrap;align-items:stretch;margin:12px 0 0;text-align:center}
.jt-discovery-action{appearance:none;box-sizing:border-box!important;display:inline-flex!important;flex-direction:column;align-items:center;justify-content:center;flex:1;min-width:0;min-height:44px;padding:8px 12px!important;margin:0!important;border:1px solid #c6b68d!important;border-radius:2px!important;background:#faf9f6!important;color:var(--jt-polish-ink)!important;font:400 13px/1.35 var(--jt-polish-serif)!important;text-decoration:none!important;cursor:pointer;white-space:normal!important;line-break:auto}
.jt-discovery-action .jt-finder-en{display:block;font-size:12px;color:var(--jt-polish-gold);font-weight:400}.jt-discovery-action .jt-finder-ja{font-size:13px;color:inherit}.jt-discovery-action[aria-pressed=true]{color:#fffaf0!important;background:#141313 var(--jt-polish-texture) center/cover!important;border-color:#a58c55!important}.jt-discovery-action[aria-pressed=true] .jt-finder-en{color:var(--jt-polish-gold-light)!important}.jt-discovery-action:hover,.jt-favourite-note:hover{border-color:#8d7640!important}
.jt-discovery-price{display:block;margin:8px 0 0;font-family:var(--jt-polish-serif)!important;font-size:17px;color:var(--jt-polish-ink);letter-spacing:.03em}
.jt-product-discovery{margin:14px 0 22px!important;clear:both}.jt-product-discovery .jt-discovery-actions{margin:0!important}.jt-product-discovery .jt-discovery-action{min-height:53px}
.jt-selection-context{margin:0 0 24px!important;color:var(--jt-polish-gold)!important;font-size:14px!important;font-family:var(--jt-polish-serif)!important;text-align:center}.jt-selection-context span{display:block}.jt-selection-context .jt-finder-en{font-size:12px;margin-bottom:5px}
.jt-discovery-page .jt-discovery-three{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.jt-discovery-page .jt-polish-cta{margin:24px auto 0!important}
.jt-discovery-page .jt-finder-card,.jt-discovery-card .jt-finder-card{height:auto!important;flex:1}
.jt-collection-tabs{display:flex;gap:8px;justify-content:center;max-width:490px;margin:0 auto 24px}.jt-collection-tabs .jt-discovery-action{min-height:55px}
.jt-compare-scroll{max-width:100%;overflow:auto;border-top:1px solid rgba(128,104,49,.35)}.jt-compare-table{width:100%;min-width:540px;border-collapse:collapse;table-layout:fixed;font-family:var(--jt-polish-serif)!important;text-align:left}.jt-compare-table th,.jt-compare-table td{padding:13px 12px;border-bottom:1px solid rgba(128,104,49,.24);vertical-align:top;font-size:14px;line-height:1.5;overflow-wrap:anywhere}.jt-compare-table th:first-child{width:120px;font-weight:400;color:var(--jt-polish-gold);background:#f8f5ed}.jt-compare-table th span,.jt-compare-table td small{display:block;margin-top:4px;font:400 12px/1.45 var(--jt-polish-serif);color:var(--jt-polish-gold)}.jt-compare-product{display:block!important;color:var(--jt-polish-ink)!important}.jt-compare-product img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:3px}.jt-compare-product span{font-size:17px!important;color:var(--jt-polish-ink)!important}.jt-compare-table .jt-discovery-action{margin:10px 0 0!important;width:100%}
.jt-discovery-status{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#201d18;color:#fffbf0;max-width:92vw;z-index:9999;padding:13px 18px;border:1px solid #b7a16b;border-radius:3px;text-align:center;font:400 14px/1.5 var(--jt-polish-serif);opacity:0;pointer-events:none;transition:opacity .2s}.jt-discovery-status.shown{opacity:1}
.jt-discovery-action:focus-visible,.jt-favourite-note:focus-visible,.jt-cup-photo:focus-visible{outline:2px solid #9c8045;outline-offset:3px}
@media(max-width:1024px){.jt-home-cup{grid-template-columns:125px minmax(108px,.8fr) minmax(0,1.4fr);gap:15px}.jt-home-cup .jt-polish-cta{grid-column:1/-1;justify-self:center}}
@media(max-width:767px){.jt-home-cup{width:calc(100% - 36px);padding:22px 0;grid-template-columns:110px minmax(0,1fr);gap:12px}.jt-cup-intro{grid-column:1/-1}.jt-cup-intro .jt-polish-heading .jt-polish-jp{font-size:21px!important}.jt-cup-photo{width:100%}.jt-cup-info .jt-finder-name{font-size:18px!important}.jt-cup-info .jt-finder-subtitle{font-size:13px!important}.jt-cup-info .jt-finder-subtitle-en{font-size:11.5px!important}.jt-home-cup .jt-polish-cta{grid-column:1/-1;max-width:none}
.jt-discovery-card .jt-favourite-note,.jt-native-discovery-card .jt-favourite-note{width:44px;height:44px;inset:3px 3px auto auto!important}.jt-discovery-action{padding:7px 6px!important;font-size:12px!important;min-height:44px}.jt-discovery-action .jt-finder-ja{font-size:12px}.jt-discovery-action .jt-finder-en{font-size:11px}.jt-product-discovery .jt-discovery-actions{gap:5px}.jt-discovery-actions{gap:5px;margin-top:10px}
.jt-discovery-page .jt-discovery-three{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 10px}.jt-selection-context{font-size:13px!important}.jt-discovery-price{font-size:15px}.jt-compare-table th,.jt-compare-table td{font-size:13px;padding:10px 8px}.jt-compare-table th:first-child{width:90px;position:sticky;left:0;z-index:1}.jt-compare-table{min-width:500px}.jt-finder-related .jt-discovery-card{flex:0 0 62%;scroll-snap-align:start}.jt-discovery-status{bottom:84px;font-size:13px}}
@media(prefers-reduced-motion:reduce){.jt-discovery-status,.jt-favourite-note,.jt-discovery-action{transition:none!important}}

.jt-native-compare{display:flex;margin:9px 0 0!important}.jt-native-compare .jt-discovery-action{min-height:44px;max-width:135px;flex:0 1 auto;padding:5px 10px!important}.jt-saved-related{border-top:1px solid rgba(128,104,49,.28);margin:36px 0 0;padding:28px 0 0}.jt-saved-related[hidden]{display:none!important}

.jt-compare-product img{max-width:180px;margin:0 auto 10px}.jt-compare-product{text-align:center}.jt-compare-table .jt-discovery-action{max-width:180px;margin:10px auto 0!important;display:flex!important}.jt-collection-shortcut{display:flex;justify-content:center;margin:18px auto 0}.jt-collection-shortcut .jt-discovery-action{max-width:220px;flex:0 1 220px}.jt-finder-summary .jt-collection-shortcut{margin:0;flex:0 1 auto}.jt-finder-summary .jt-collection-shortcut .jt-discovery-action{flex:auto}.jt-discovery-card .jt-discovery-actions .jt-discovery-action{max-width:160px}.jt-discovery-card .jt-discovery-actions{justify-content:flex-start}
/* Keep an intentional, centered third choice on two-column mobile layouts. */
.jt-cup-info .jt-finder-subtitle,.jt-discovery-card .jt-finder-subtitle{line-break:strict;word-break:normal;overflow-wrap:break-word}
@media(max-width:767px){#jt-selection-page .jt-discovery-three>.jt-discovery-card:nth-child(3):last-child{grid-column:1/-1;width:calc((100% - 10px)/2);justify-self:center}.jt-saved-related .jt-discovery-three>.jt-discovery-card:nth-child(3):last-child{grid-column:1/-1;width:calc((100% - 10px)/2);justify-self:center}}

/* v19: the daily cup follows the complete EXPLORE JAZZ & TEA section. */
#pagetopAnchor #collections + #jt-home-cup{width:100%;max-width:none;margin:28px auto 34px!important;padding:28px 0!important;border-top:1px solid rgba(128,104,49,.30);border-bottom:1px solid rgba(128,104,49,.30)}
/* The category title is the single primary heading; the body starts with its lead. */
html.jt-discovery-page-active #pagetopAnchor .jt-discovery-page{margin:24px auto 32px!important;padding:10px 0 24px!important}
.jt-discovery-page .jt-discovery-lead{margin:0 auto 19px!important}
#jt-selection-page .jt-selection-context{margin:0 auto 26px!important}
#jt-selection-page .jt-selection-footer{margin:34px auto 0;padding:24px 0 0;border-top:1px solid rgba(128,104,49,.28);width:100%;text-align:center}
#jt-selection-page .jt-selection-footer .jt-finder-note{margin:0 auto 20px!important;max-width:48em}
#jt-selection-page .jt-selection-footer-actions{width:100%;max-width:486px;margin:0 auto!important;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;justify-content:center;align-items:stretch}
#jt-selection-page .jt-selection-footer-actions .jt-polish-cta{box-sizing:border-box!important;width:100%!important;max-width:none!important;min-height:62px;margin:0!important;padding:12px 14px!important;display:flex!important;flex-direction:column;justify-content:center;align-items:center;border:1px solid #b7a16b!important;border-radius:3px!important;text-align:center;white-space:normal!important}
#jt-selection-page .jt-selection-footer-actions .jt-polish-cta .jt-polish-en{font:400 12px/1.35 var(--jt-polish-serif)!important;letter-spacing:.07em}
#jt-selection-page .jt-selection-footer-actions .jt-polish-cta .jt-polish-jp{font:400 14px/1.5 var(--jt-polish-serif)!important}
#jt-selection-page .jt-selection-footer-actions .jt-selection-secondary{color:var(--jt-polish-ink)!important;background:#faf9f6!important}
#jt-selection-page .jt-selection-footer-actions .jt-selection-secondary .jt-polish-en{color:var(--jt-polish-gold)!important}
#jt-selection-page .jt-selection-footer-actions .jt-selection-secondary .jt-polish-jp{color:var(--jt-polish-ink)!important}
#jt-selection-page .jt-selection-footer-actions .jt-selection-secondary:hover{background:#eee9df!important}
@media(max-width:767px){
#pagetopAnchor #collections + #jt-home-cup{margin:22px auto 27px!important;padding:22px 0!important}
html.jt-discovery-page-active #pagetopAnchor .jt-discovery-page{margin:18px auto 24px!important;padding:6px 0 20px!important}
#jt-selection-page .jt-selection-context{margin-bottom:20px!important}
#jt-selection-page .jt-selection-footer{margin-top:27px;padding-top:20px}
#jt-selection-page .jt-selection-footer-actions{gap:8px}
#jt-selection-page .jt-selection-footer-actions .jt-polish-cta{padding:9px 5px!important;min-height:54px}
#jt-selection-page .jt-selection-footer-actions .jt-polish-cta .jt-polish-en{font-size:10px!important}
#jt-selection-page .jt-selection-footer-actions .jt-polish-cta .jt-polish-jp{font-size:12px!important}
}
@media(max-width:359px){#jt-selection-page .jt-selection-footer-actions{grid-template-columns:1fr;max-width:260px}}
@media(prefers-reduced-motion:reduce){.jt-favourite-note::before{transition:none!important}}

/* Home only: no decorative diamond separator or redundant bottom rule below the daily cup. */
#pagetopAnchor #collections + #jt-home-cup{border-bottom:0!important;margin-bottom:16px!important;padding-bottom:22px!important}
#pagetopAnchor #collections ~ #jtea-divider,#pagetopAnchor #collections ~ .jt-finder-teaser{display:none!important}
@media(max-width:767px){#pagetopAnchor #collections + #jt-home-cup{margin-bottom:12px!important;padding-bottom:18px!important}}

/* Musical gesture: a single quaver becomes two ascending, beamed quavers. */
.jt-favourite-note .jt-note-single .jt-note-head{fill:currentColor;stroke:none}
.jt-favourite-note .jt-note-duet{display:none}
.jt-favourite-note[aria-pressed=true] .jt-note-single{display:none}
.jt-favourite-note[aria-pressed=true] .jt-note-duet{display:block}
.jt-favourite-note .jt-note-duet .jt-note-head,.jt-favourite-note .jt-note-beam{fill:currentColor;stroke:none}
.jt-favourite-note[aria-pressed=true].jt-note-animate svg{animation:jt-note-rise .38s cubic-bezier(.2,.7,.3,1) both;transform-origin:50% 70%}
@keyframes jt-note-rise{0%{transform:translateY(2px) scale(.92);opacity:.65}48%{transform:translateY(-3px) scale(1.04);opacity:1}100%{transform:translateY(0) scale(1);opacity:1}}
@media(prefers-reduced-motion:reduce){.jt-favourite-note[aria-pressed=true].jt-note-animate svg{animation:none!important}}

/* Ink impression, not a polished plastic badge: irregular gold rim and restrained paper grain. */
.jt-favourite-note::before{border-color:transparent!important;background:rgba(248,244,234,.84);border-radius:50%}
.jt-favourite-note[aria-pressed=true]::before{background:linear-gradient(147deg,#e8d9b5 0%,#dac69a 66%,#cfb77d 100%);border-color:transparent!important}
.jt-favourite-note svg{position:relative;z-index:1;--jt-ink-wear:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Cmask%20id%3D%22wear%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20fill%3D%22white%22%2F%3E%3Cg%20fill%3D%22black%22%3E%3Cellipse%20cx%3D%2212.36%22%20cy%3D%2213.01%22%20rx%3D%220.24%22%20ry%3D%220.30%22%20opacity%3D%220.60%22%2F%3E%3Cellipse%20cx%3D%2211.60%22%20cy%3D%2217.09%22%20rx%3D%220.39%22%20ry%3D%220.30%22%20opacity%3D%220.55%22%2F%3E%3Cellipse%20cx%3D%222.98%22%20cy%3D%2216.22%22%20rx%3D%220.32%22%20ry%3D%220.24%22%20opacity%3D%220.38%22%2F%3E%3Cellipse%20cx%3D%2211.48%22%20cy%3D%2217.80%22%20rx%3D%220.45%22%20ry%3D%220.28%22%20opacity%3D%220.66%22%2F%3E%3Cellipse%20cx%3D%2212.52%22%20cy%3D%2221.72%22%20rx%3D%220.45%22%20ry%3D%220.30%22%20opacity%3D%220.51%22%2F%3E%3Cellipse%20cx%3D%226.19%22%20cy%3D%228.97%22%20rx%3D%220.39%22%20ry%3D%220.22%22%20opacity%3D%220.52%22%2F%3E%3Cellipse%20cx%3D%2210.82%22%20cy%3D%2218.27%22%20rx%3D%220.22%22%20ry%3D%220.19%22%20opacity%3D%220.66%22%2F%3E%3Cellipse%20cx%3D%2215.23%22%20cy%3D%222.84%22%20rx%3D%220.25%22%20ry%3D%220.31%22%20opacity%3D%220.59%22%2F%3E%3Cellipse%20cx%3D%226.41%22%20cy%3D%2213.78%22%20rx%3D%220.43%22%20ry%3D%220.31%22%20opacity%3D%220.67%22%2F%3E%3Cellipse%20cx%3D%2219.19%22%20cy%3D%2212.20%22%20rx%3D%220.33%22%20ry%3D%220.16%22%20opacity%3D%220.48%22%2F%3E%3Cellipse%20cx%3D%2221.40%22%20cy%3D%224.92%22%20rx%3D%220.34%22%20ry%3D%220.31%22%20opacity%3D%220.59%22%2F%3E%3Cellipse%20cx%3D%2221.39%22%20cy%3D%2213.07%22%20rx%3D%220.18%22%20ry%3D%220.15%22%20opacity%3D%220.63%22%2F%3E%3Cellipse%20cx%3D%229.29%22%20cy%3D%2212.93%22%20rx%3D%220.34%22%20ry%3D%220.28%22%20opacity%3D%220.54%22%2F%3E%3Cellipse%20cx%3D%2218.52%22%20cy%3D%226.41%22%20rx%3D%220.30%22%20ry%3D%220.23%22%20opacity%3D%220.67%22%2F%3E%3Cellipse%20cx%3D%2219.81%22%20cy%3D%224.52%22%20rx%3D%220.37%22%20ry%3D%220.31%22%20opacity%3D%220.43%22%2F%3E%3Cellipse%20cx%3D%2210.85%22%20cy%3D%227.43%22%20rx%3D%220.30%22%20ry%3D%220.19%22%20opacity%3D%220.59%22%2F%3E%3Cellipse%20cx%3D%2214.04%22%20cy%3D%224.68%22%20rx%3D%220.35%22%20ry%3D%220.18%22%20opacity%3D%220.38%22%2F%3E%3Cellipse%20cx%3D%2211.86%22%20cy%3D%2221.73%22%20rx%3D%220.47%22%20ry%3D%220.26%22%20opacity%3D%220.51%22%2F%3E%3Cellipse%20cx%3D%222.94%22%20cy%3D%2210.55%22%20rx%3D%220.43%22%20ry%3D%220.18%22%20opacity%3D%220.48%22%2F%3E%3Cellipse%20cx%3D%226.61%22%20cy%3D%2215.40%22%20rx%3D%220.21%22%20ry%3D%220.28%22%20opacity%3D%220.60%22%2F%3E%3Cellipse%20cx%3D%2215.95%22%20cy%3D%2220.03%22%20rx%3D%220.30%22%20ry%3D%220.21%22%20opacity%3D%220.51%22%2F%3E%3Cellipse%20cx%3D%224.57%22%20cy%3D%226.71%22%20rx%3D%220.23%22%20ry%3D%220.29%22%20opacity%3D%220.71%22%2F%3E%3Cellipse%20cx%3D%2221.52%22%20cy%3D%2211.85%22%20rx%3D%220.42%22%20ry%3D%220.28%22%20opacity%3D%220.51%22%2F%3E%3Cellipse%20cx%3D%2221.90%22%20cy%3D%2215.85%22%20rx%3D%220.19%22%20ry%3D%220.25%22%20opacity%3D%220.73%22%2F%3E%3Cellipse%20cx%3D%2221.51%22%20cy%3D%2210.18%22%20rx%3D%220.17%22%20ry%3D%220.20%22%20opacity%3D%220.51%22%2F%3E%3Cellipse%20cx%3D%2213.47%22%20cy%3D%2211.60%22%20rx%3D%220.45%22%20ry%3D%220.12%22%20opacity%3D%220.58%22%2F%3E%3Cellipse%20cx%3D%2211.31%22%20cy%3D%2216.57%22%20rx%3D%220.26%22%20ry%3D%220.17%22%20opacity%3D%220.64%22%2F%3E%3Cellipse%20cx%3D%229.74%22%20cy%3D%2214.81%22%20rx%3D%220.39%22%20ry%3D%220.28%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%2214.26%22%20cy%3D%2216.40%22%20rx%3D%220.47%22%20ry%3D%220.17%22%20opacity%3D%220.45%22%2F%3E%3Cellipse%20cx%3D%2214.82%22%20cy%3D%229.68%22%20rx%3D%220.44%22%20ry%3D%220.31%22%20opacity%3D%220.36%22%2F%3E%3Cellipse%20cx%3D%2213.85%22%20cy%3D%2211.58%22%20rx%3D%220.20%22%20ry%3D%220.25%22%20opacity%3D%220.69%22%2F%3E%3Cellipse%20cx%3D%223.95%22%20cy%3D%2213.24%22%20rx%3D%220.24%22%20ry%3D%220.20%22%20opacity%3D%220.55%22%2F%3E%3Cellipse%20cx%3D%2219.43%22%20cy%3D%2211.60%22%20rx%3D%220.38%22%20ry%3D%220.17%22%20opacity%3D%220.47%22%2F%3E%3Cellipse%20cx%3D%2211.28%22%20cy%3D%222.69%22%20rx%3D%220.24%22%20ry%3D%220.28%22%20opacity%3D%220.53%22%2F%3E%3Cellipse%20cx%3D%223.52%22%20cy%3D%2213.38%22%20rx%3D%220.18%22%20ry%3D%220.17%22%20opacity%3D%220.49%22%2F%3E%3Cellipse%20cx%3D%2218.11%22%20cy%3D%2213.50%22%20rx%3D%220.24%22%20ry%3D%220.26%22%20opacity%3D%220.52%22%2F%3E%3Cellipse%20cx%3D%2214.76%22%20cy%3D%224.69%22%20rx%3D%220.18%22%20ry%3D%220.24%22%20opacity%3D%220.56%22%2F%3E%3Cellipse%20cx%3D%229.94%22%20cy%3D%2213.00%22%20rx%3D%220.23%22%20ry%3D%220.29%22%20opacity%3D%220.36%22%2F%3E%3Cellipse%20cx%3D%2216.74%22%20cy%3D%222.93%22%20rx%3D%220.30%22%20ry%3D%220.15%22%20opacity%3D%220.62%22%2F%3E%3Cellipse%20cx%3D%2217.72%22%20cy%3D%228.77%22%20rx%3D%220.30%22%20ry%3D%220.19%22%20opacity%3D%220.39%22%2F%3E%3Cellipse%20cx%3D%2218.15%22%20cy%3D%223.29%22%20rx%3D%220.42%22%20ry%3D%220.26%22%20opacity%3D%220.61%22%2F%3E%3Cellipse%20cx%3D%2212.65%22%20cy%3D%224.49%22%20rx%3D%220.30%22%20ry%3D%220.29%22%20opacity%3D%220.64%22%2F%3E%3Cellipse%20cx%3D%225.10%22%20cy%3D%226.88%22%20rx%3D%220.22%22%20ry%3D%220.26%22%20opacity%3D%220.50%22%2F%3E%3Cellipse%20cx%3D%2210.98%22%20cy%3D%2218.56%22%20rx%3D%220.42%22%20ry%3D%220.27%22%20opacity%3D%220.61%22%2F%3E%3Cellipse%20cx%3D%2215.84%22%20cy%3D%2218.74%22%20rx%3D%220.18%22%20ry%3D%220.24%22%20opacity%3D%220.66%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M11.1%208.4l1.0-.3M5%2018.6l1.1-.3M18.2%209.9l1.1-.4M15.3%2013.9l1.2.3%22%20stroke%3D%22black%22%20stroke-width%3D%22.34%22%20opacity%3D%22.75%22%2F%3E%3C%2Fmask%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20fill%3D%22white%22%20mask%3D%22url%28%23wear%29%22%2F%3E%3C%2Fsvg%3E");mask-image:var(--jt-ink-wear);-webkit-mask-image:var(--jt-ink-wear);mask-size:100% 100%;-webkit-mask-size:100% 100%;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat}

/* Editorial daily cup: one compact centred composition with the CTA connected to the tea it describes. */
#pagetopAnchor #collections + #jt-home-cup{
 width:100%;max-width:850px;margin:28px auto 25px!important;padding:30px 12px 24px!important;
 grid-template-columns:minmax(125px,.72fr) minmax(140px,1fr) minmax(185px,1.16fr);
 grid-template-areas:"intro photo info" "intro photo action";
 column-gap:27px;row-gap:13px;align-items:center;
}
#jt-home-cup .jt-cup-intro{grid-area:intro;text-align:center;align-self:center;padding:0 3px}
#jt-home-cup .jt-cup-photo{grid-area:photo;width:100%;max-width:300px;justify-self:center;align-self:center}
#jt-home-cup .jt-cup-photo img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}
#jt-home-cup .jt-cup-info{grid-area:info;align-self:end;justify-self:stretch;min-width:0}
#jt-home-cup .jt-cup-info .jt-finder-name{font-size:23px!important;line-height:1.25!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle{font-size:14px!important;line-height:1.55!important;overflow-wrap:break-word;word-break:normal}
#jt-home-cup .jt-cup-info .jt-finder-subtitle-en{font-size:12px!important;line-height:1.5!important}
#jt-home-cup .jt-cup-info .jt-discovery-price{margin:7px 0 0!important;font-size:17px!important;line-height:1.3!important}
#pagetopAnchor #jt-home-cup > a.jt-polish-cta,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:link,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:visited,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:hover,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:focus,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:active{
 grid-area:action;justify-self:start;align-self:start;display:flex!important;
 flex-direction:column;align-items:center;justify-content:center;width:100%!important;max-width:238px!important;
 min-height:55px!important;padding:9px 12px!important;margin:0!important;box-sizing:border-box!important;
 background-color:#141313!important;background-image:var(--jt-polish-texture,none)!important;background-position:center!important;background-size:cover!important;background-repeat:no-repeat!important;
 border:1px solid #b49a63!important;border-radius:3px!important;opacity:1!important;visibility:visible!important;
 text-decoration:none!important;text-align:center!important;white-space:normal!important;line-height:1.4!important;color:#fffaf0!important;
 -webkit-tap-highlight-color:transparent;
}
#pagetopAnchor #jt-home-cup > a.jt-polish-cta::before,#pagetopAnchor #jt-home-cup > a.jt-polish-cta::after{content:none!important;display:none!important}
#pagetopAnchor #jt-home-cup > a.jt-polish-cta .jt-polish-en{display:block!important;font-size:11.5px!important;line-height:1.3!important;letter-spacing:.09em!important;color:#dfcb98!important;-webkit-text-fill-color:#dfcb98!important}
#pagetopAnchor #jt-home-cup > a.jt-polish-cta .jt-polish-jp{display:block!important;font-size:13px!important;line-height:1.5!important;letter-spacing:.015em!important;color:#fffaf0!important;-webkit-text-fill-color:#fffaf0!important;margin:3px 0 0!important}
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:hover{border-color:#e0c78f!important}
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:focus-visible{outline:2px solid #91733d!important;outline-offset:3px!important}
@media(min-width:768px) and (max-width:1150px){
#pagetopAnchor #collections + #jt-home-cup{max-width:620px;grid-template-columns:minmax(180px,.95fr) minmax(190px,1.05fr);grid-template-areas:"intro intro" "photo info" "photo action";column-gap:21px;row-gap:13px;padding:24px 8px 20px!important}
#jt-home-cup .jt-cup-intro{margin-bottom:8px}
}
@media(max-width:767px){
#pagetopAnchor #collections + #jt-home-cup{max-width:440px;margin:21px auto 25px!important;padding:23px 0 5px!important;grid-template-columns:minmax(0,.80fr) minmax(0,1.20fr);grid-template-areas:"intro intro" "photo info" "action action";column-gap:14px;row-gap:17px;align-items:center}
#jt-home-cup .jt-cup-intro{margin:0 0 2px}
#jt-home-cup .jt-cup-photo{width:100%;max-width:none;justify-self:stretch}
#jt-home-cup .jt-cup-photo img{aspect-ratio:4/3;object-position:center}
#jt-home-cup .jt-cup-info{align-self:center}
#jt-home-cup .jt-cup-intro .jt-polish-heading .jt-polish-jp{font-size:22px!important}
#jt-home-cup .jt-cup-info .jt-finder-name{font-size:19px!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle{font-size:13px!important;line-height:1.55!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle-en{font-size:11.5px!important}
#jt-home-cup .jt-cup-info .jt-discovery-price{font-size:16px!important;margin-top:5px!important}
#pagetopAnchor #jt-home-cup > a.jt-polish-cta,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:link,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:visited,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:hover,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:focus,
#pagetopAnchor #jt-home-cup > a.jt-polish-cta:active{grid-area:action;justify-self:center;max-width:245px!important;min-height:55px!important;margin-top:2px!important}
}
@media(max-width:359px){#pagetopAnchor #collections + #jt-home-cup{column-gap:10px;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr)}#jt-home-cup .jt-cup-info .jt-finder-name{font-size:17px!important}}

/* A pale gold note without a rim; the rhythm of the selected state is ink-black and aged gold. */
.jt-native-discovery-card .jt-favourite-note,.jt-discovery-card .jt-favourite-note{color:#9e8550!important}
.jt-favourite-note::before{border:0!important;box-shadow:none!important;background:rgba(248,244,234,.76)}
.jt-favourite-note::after{content:none!important;display:none!important}
.jt-native-discovery-card .jt-favourite-note[aria-pressed=true],.jt-discovery-card .jt-favourite-note[aria-pressed=true]{color:#c7a45e!important}
.jt-favourite-note[aria-pressed=true]::before{background:#191715!important;border:0!important;box-shadow:none!important}
.jt-favourite-note:focus-visible::before{outline:2px solid #8f7341;outline-offset:2px}
/* Actual listing typography: same lining/tabular numerals and exact faces, weight, tracking. */
#jt-home-cup .jt-cup-info .jt-finder-name{font-family:"Vollkorn","Noto Serif JP","Hiragino Mincho ProN",serif!important;font-size:20px!important;font-weight:400!important;line-height:1.24!important;letter-spacing:.015em!important;color:#302923!important;font-variant-numeric:lining-nums!important;font-feature-settings:"palt" 1!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle{font-family:"Noto Serif JP","Hiragino Mincho ProN",serif!important;font-size:13px!important;font-weight:500!important;line-height:1.55!important;letter-spacing:normal!important;color:#302923!important;font-feature-settings:"palt" 1!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle-en{font-family:"Vollkorn",Georgia,serif!important;font-size:12.5px!important;font-weight:400!important;font-style:italic!important;line-height:1.42!important;letter-spacing:normal!important;color:#806a35!important;font-variant-numeric:lining-nums!important;font-feature-settings:"palt" 1!important}
#jt-home-cup .jt-cup-info .jt-discovery-price,.jt-discovery-card .jt-discovery-price{font-family:"Vollkorn",Georgia,serif!important;font-size:17px!important;font-weight:400!important;line-height:1.35!important;letter-spacing:.8px!important;color:#2c2321!important;font-variant-numeric:lining-nums tabular-nums!important;font-feature-settings:"lnum" 1,"tnum" 1!important}
@media(max-width:767px){
#jt-home-cup .jt-cup-info .jt-finder-name{font-size:16px!important;line-height:1.25!important;letter-spacing:.01em!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle{font-size:14px!important;line-height:1.45!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle-en{font-size:11.5px!important;line-height:1.3!important;letter-spacing:0!important}
#jt-home-cup .jt-cup-info .jt-discovery-price,.jt-discovery-card .jt-discovery-price{font-size:15px!important;line-height:1.35!important}
}

/* Revision sentinel: do not render controls unless current styles applied. */
:root{--jt-discovery-revision:32}
/* Match the catalogue's vertical rhythm rather than compressing the text into one line. */
#jt-home-cup .jt-cup-info{display:flex;flex-direction:column;gap:0}
#jt-home-cup .jt-cup-info .jt-finder-name{display:block!important;margin:0!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle{display:block!important;margin:8px 0 0!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle-en{display:block!important;margin:2px 0 0!important}
#jt-home-cup .jt-cup-info .jt-discovery-price{display:block!important;margin:9px 0 0!important}
@media(max-width:767px){
#jt-home-cup .jt-cup-info .jt-finder-subtitle{margin:6px 0 0!important}
#jt-home-cup .jt-cup-info .jt-discovery-price{margin:7px 0 0!important}
}
@media(max-width:767px){
#jt-home-cup .jt-cup-info .jt-finder-subtitle{font-size:12px!important;line-height:1.5!important}
#jt-home-cup .jt-cup-info .jt-finder-subtitle-en{line-height:1.35!important}
}

/* Header shortcut: one compact link before the unchanged native cart. */
#mainHeader #basenav #baseMenu ul.jt-header-cart-pair{display:flex!important;flex-flow:row nowrap!important;align-items:center!important;justify-content:flex-end!important;gap:3px!important;white-space:nowrap}
#mainHeader #basenav #baseMenu ul.jt-header-cart-pair::before,#mainHeader #basenav #baseMenu ul.jt-header-cart-pair::after{display:none!important;content:none!important}
#mainHeader #basenav #baseMenu .jt-header-fav-item{display:block!important;float:none!important;flex:0 0 auto!important;position:relative!important;width:44px!important;min-width:44px!important;height:30px!important;margin:0!important;padding:0!important;list-style:none!important;border:0!important;background:transparent!important}
#mainHeader #basenav #baseMenu .jt-header-fav-link{display:flex!important;align-items:center!important;justify-content:center!important;gap:3px!important;width:100%!important;height:100%!important;box-sizing:border-box!important;position:relative!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important;text-decoration:none!important;color:#d2bb83!important;line-height:1!important}
#mainHeader #basenav #baseMenu .jt-header-fav-link::before,#mainHeader #basenav #baseMenu .jt-header-fav-link::after{content:none!important;display:none!important}
#mainHeader #basenav #baseMenu .jt-header-fav-icon{display:block!important;flex:none!important;width:19px!important;height:19px!important;fill:none!important;stroke:currentColor!important;stroke-width:1.25!important;stroke-linecap:round!important;stroke-linejoin:round!important;pointer-events:none}
#mainHeader #basenav #baseMenu .jt-header-fav-icon .jt-note-head{fill:currentColor!important;stroke:none!important}
#mainHeader #basenav #baseMenu .jt-header-fav-count{display:block!important;min-width:0!important;margin:0!important;padding:0!important;color:inherit!important;font:400 10px/1 "Vollkorn",Georgia,serif!important;font-variant-numeric:lining-nums tabular-nums!important;letter-spacing:0!important;pointer-events:none}
#mainHeader #basenav #baseMenu .jt-header-fav-count[hidden]{display:none!important}
#mainHeader #basenav #baseMenu .jt-header-fav-link:hover{color:#f0dfb3!important}
#mainHeader #basenav #baseMenu .jt-header-fav-link:focus-visible{outline:1px solid currentColor!important;outline-offset:0!important}
@media(min-width:1001px){#mainHeader>.headnav{flex-basis:494px!important}}
@media(max-width:1000px){
#mainHeader #basenav #baseMenu .jt-header-fav-item{height:44px!important}
#mainHeader #basenav #baseMenu .jt-header-fav-link{color:#92793f!important}
#mainHeader #basenav #baseMenu .jt-header-fav-link:hover{color:#725a28!important}
#mainHeader #basenav #baseMenu .jt-header-fav-icon{width:20px!important;height:20px!important}
#mainHeader #basenav #baseMenu ul.jt-header-cart-pair{gap:2px!important}
}
@media(max-width:390px){html body #headerwrap #shoplogo img.logoImage{max-width:calc(100vw - 194px)!important;height:auto!important}}
/* Match the original cart's alignment, without enlarging the header bar. */
@media(min-width:1001px){#mainHeader #basenav #baseMenu ul.jt-header-cart-pair{height:27px!important}}
@media(max-width:1000px){#mainHeader #basenav #baseMenu ul.jt-header-cart-pair{height:35px!important}}

/* Same deep-gold filled musical note as a saved product; small count upper right. */
#mainHeader #basenav #baseMenu .jt-header-fav-link{color:#c7a45e!important;gap:0!important}
#mainHeader #basenav #baseMenu .jt-header-fav-disc{display:grid!important;place-items:center!important;background:#191715!important;border:0!important;border-radius:50%!important;width:28px!important;height:28px!important;flex:none!important;padding:0!important;margin:0!important;box-shadow:none!important}
#mainHeader #basenav #baseMenu .jt-header-fav-icon{width:17px!important;height:17px!important;overflow:visible!important}
#mainHeader #basenav #baseMenu .jt-header-fav-icon .jt-note-beam,#mainHeader #basenav #baseMenu .jt-header-fav-icon .jt-note-head{fill:currentColor!important;stroke:none!important}
#mainHeader #basenav #baseMenu .jt-header-fav-link:hover{color:#e1c78e!important}
#mainHeader #basenav #baseMenu .jt-header-fav-count{position:absolute!important;top:-1px!important;right:0!important;display:grid!important;place-items:center!important;min-width:13px!important;height:13px!important;border:0!important;border-radius:10px!important;padding:0 2px!important;background:#191715!important;color:#dfc78a!important;font-size:9px!important;font-weight:400!important;line-height:1!important;letter-spacing:0!important}
#mainHeader #basenav #baseMenu .jt-header-fav-count[hidden]{display:none!important}
@media(max-width:1000px){
#mainHeader #basenav #baseMenu .jt-header-fav-disc{width:30px!important;height:30px!important}
#mainHeader #basenav #baseMenu .jt-header-fav-icon{width:18px!important;height:18px!important}
#mainHeader #basenav #baseMenu .jt-header-fav-count{top:1px!important;right:0!important}
}

/* The counter is a discreet unboxed numeral; allow more air before the cart on phones. */
#mainHeader #basenav #baseMenu .jt-header-fav-count{background:transparent!important;border-radius:0!important;border:0!important;box-shadow:none!important;padding:0!important;color:#c7a45e!important;font-size:10px!important;font-weight:400!important}
@media(max-width:1000px){
#mainHeader #basenav #baseMenu ul.jt-header-cart-pair{gap:9px!important}
#mainHeader #basenav #baseMenu .jt-header-fav-count{color:#92793f!important;top:0!important;right:-1px!important}
}
/* Preserve ample clear space between logo and controls even on a 320px screen. */
@media(max-width:390px){html body #headerwrap #shoplogo img.logoImage{max-width:calc(100vw - 208px)!important}}

@media(prefers-reduced-motion:reduce){.jt-finder *,.jt-finder-teaser *,.jt-finder-related *{scroll-behavior:auto!important;transition:none!important}}
/* v32 — keep editorial text centred; preserve catalogue, forms, tables, legal,
   reward-card, article-body and checkout alignment. */
html body #mainFooter #utilities .utility.shipping .banner .deliveryicon > :is(h4,p){
 text-align:center!important;
}
html.jt-polish-about body #pagetopAnchor #shipping .jt-polish-shipping-part,
html.jt-polish-about body #pagetopAnchor #shipping .jt-polish-shipping-part > :is(h4,p){
 text-align:center!important;
}
html body.BlogAsPage #pagetopAnchor #blog .blogListMain > .blog_inner > .blog_title,
html body.BlogAsPage #pagetopAnchor #blog .blogListMain > .blog_inner > .blog_title h2{
 text-align:center!important;
}
html.jt-polish-membership body #pagetopAnchor .mainArea-inner .content > .heading,
html.jt-polish-membership body #pagetopAnchor .mainArea-inner .content > .description > p,
html.jt-polish-membership body #pagetopAnchor .mainArea-inner .about-point > .heading-point,
html.jt-polish-membership body #pagetopAnchor .mainArea-inner .reward-list > p.description{
 text-align:center!important;
}
/* The older readable-detail layer applied a left-aligned section heading on
   every product. Restore the former centred heading, not the table/body. */
html.jtea-detail-refine.jtea-detail-finish.jtea-detail-readable body #item_page_wrap #item-body #item_detail .jtea-content .jtea-section-title.jd-section-bilingual,
html.jtea-lesson-v31.jtea-detail-refine.jtea-detail-finish.jtea-detail-readable body #item_page_wrap #item-body #item_detail .jtea-section-title.jd-section-bilingual{
 text-align:center!important;border-left:0!important;padding-left:0!important;
}
/* v30 — readable search and selection states, consistent touch targets. */
html.jt-polish-v8.jt-polish-v9 body #pagetopAnchor .jt-v9-search > h2.noItemsMessage.jt-v9-heading {
  padding:18px 14px!important;margin:0 0 15px!important;
  background:#faf8f3!important;border:1px solid #d8cdb7!important;border-radius:3px!important;
}
html.jt-polish-v8.jt-polish-v9 body #pagetopAnchor .jt-v9-search > h2.noItemsMessage .jt-v9-heading-en{color:#806a35!important;font-size:12px!important}
html.jt-polish-v8.jt-polish-v9 body #pagetopAnchor .jt-v9-search > h2.noItemsMessage .jt-v9-heading-ja{color:#302923!important;font-size:clamp(17px,1.45vw,21px)!important;line-height:1.5!important}
html.jt-polish-v8.jt-polish-v9 body #pagetopAnchor .jt-v9-search > .notfound.categoryMap{margin-top:24px!important;padding-top:24px!important}
.jt-finder-empty{display:flex;flex-direction:column;align-items:center;gap:6px;padding:20px 14px;line-height:1.55}
.jt-finder-empty .jt-finder-ja{order:-1;font-size:15px;color:#302923;line-height:1.6}
.jt-finder-empty .jt-finder-en{font-size:13px;color:#655c4e;line-height:1.5}
.jt-discovery-page .jt-discovery-lead{font-size:15px!important;line-height:1.7!important}
.jt-finder-intro .jt-finder-en{color:#655c4e;font-size:13px!important;line-height:1.5}
.jt-discovery-action{min-height:44px}
.jt-selection-context .jt-finder-ja{font-size:14px;line-height:1.5}
.jt-finder a:focus-visible,.jt-finder button:focus-visible,.jt-product-discovery button:focus-visible,.jt-header-fav-link:focus-visible{outline:2px solid #987b40;outline-offset:3px}
html.jt-polish-v8 body #purchase_form .membershipPoint__attention{font-size:13.5px!important;line-height:1.65!important}
html.jt-polish-v8 body #purchase_form a.membershipPoint__attentionLink{border-bottom:0!important;box-shadow:none!important;text-decoration:underline!important;text-decoration-thickness:1px!important;text-underline-offset:.2em}
@media(max-width:767px){
  html.jt-polish-v8.jt-polish-v9 body #pagetopAnchor .jt-v9-search > h2.noItemsMessage.jt-v9-heading{padding:15px 11px!important}
  .jt-finder-empty{padding:17px 10px}
  .jt-finder-empty .jt-finder-ja{font-size:14px}
  .jt-discovery-page .jt-discovery-lead{font-size:14px!important}
  .jt-finder-intro .jt-finder-en{font-size:12px!important}
}

`;
  function currentStylesReady(){return getComputedStyle(document.documentElement).getPropertyValue('--jt-discovery-revision').trim()==='32'}
  function styles(){
    // A legacy copy of TEA FINDER may run first from the original theme loader.
    // Upgrade its shared style node in-place, preserving the legacy ID so it cannot reinsert stale rules.
    let s=q('#jt-finder-style');
    if(!s){s=el('style');s.id='jt-finder-style';document.head.append(s)}
    if(s.dataset.jtRevision!=='32'||s.textContent!==css){s.textContent=css;s.dataset.jtRevision='32'}
    return currentStylesReady();
  }
  function pair(node,en,ja,enClass='jt-finder-en',jaClass='jt-finder-ja'){const e=el('span',enClass,en);e.lang='en';const j=el('span',jaClass,ja);j.lang='ja';node.append(e,j);return node;}
  function intro(node,en,ja,description,descEn){const h=pair(el('h2','jt-polish-heading'),en,ja,'jt-polish-en','jt-polish-jp');const p=el('p','jt-finder-intro',description);const e=el('span','jt-finder-en',descEn);e.lang='en';p.append(e);node.append(h,p);}
  function cta(ja,en,url){return pair(link('',url,'jt-finder-link jt-polish-cta'),en,ja,'jt-polish-en','jt-polish-jp');}
  function note(ja,en){const p=el('p','jt-finder-note',ja);const x=el('span','jt-finder-en',en);x.lang='en';p.append(x);return p;}
  function link(text,url,cls='jt-finder-link'){const a=el('a',cls,text);a.href=jtNativeURL(url);return a;}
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
    for(const b of all('.jt-finder-nav>a')){b.href=jtNativeURL(finderURL);if(!q('.jt-v10-nav-en',b)||!q('.jt-v10-nav-ja',b))navPair(b);}
  }
  function categoryCards(){
    if(path!==explore||isDedicated()||view)return;
    for(const list of all('ul.ChildCategories')){
      const original=Array.from(list.children).find(n=>q('a[href*="/categories/6778147"]',n));
      if(!original)continue;
      let a=finderURL!==fallbackURL?Array.from(list.children).map(n=>q(':scope > a',n)).find(b=>b&&b.getAttribute('href')?.replace('https://www.jtea.shop','').replace(/\/$/,'')===finderURL):null;
      if(!a){
        const existing=q(':scope > .jt-finder-category > a',list);if(existing){existing.href=jtNativeURL(finderURL);continue;}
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
    // Keep non-personal selection in the URL, so Back and reload restore the same filter.
    const initialParams=new URLSearchParams(location.search);
    for(const g of groups){const v=initialParams.get('jt-'+g.key);if(v&&teas.some(t=>tags(t,g.key).includes(v)))selected[g.key]=v;}
    const initialLimit=parseInt(initialParams.get('jt-limit')||'4',10);if(Number.isFinite(initialLimit))limit=Math.max(4,Math.min(teas.length,initialLimit));
    const buttons=[];const advanced=el('details','jt-finder-advanced');const advancedLabel=el('summary','','香り・味わい・カフェインなどで絞り込む');advancedLabel.append(el('span','jt-finder-en','More preferences'));advanced.append(advancedLabel);advanced.open=Object.keys(selected).some(k=>!['moods','genres'].includes(k)&&selected[k]);
    const counts=(key)=>{const m=new Map();for(const x of teas)for(const v of tags(x,key))m.set(v,(m.get(v)||0)+1);return [...m.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ja'));};
    for(const g of groups){const labels=counts(g.key);if(!labels.length)continue;const fs=el('fieldset','jt-finder-group');const legend=el('legend','',g.ja);legend.append(el('small','',g.en));fs.append(legend);const chips=el('div','jt-finder-chips');for(const [v] of labels){const b=pair(el('button','jt-finder-chip'),english[v]||'',v);b.dataset.tag=v;b.type='button';b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{selected[g.key]=selected[g.key]===v?null:v;limit=12;render();});buttons.push([b,g.key,v]);chips.append(b);}fs.append(chips);(['moods','genres'].includes(g.key)?sec:advanced).append(fs);}
    if(advanced.children.length>1)sec.append(advanced);
    const summary=el('div','jt-finder-summary');const count=el('span','');count.setAttribute('aria-live','polite');const reset=pair(el('button','jt-finder-clear'),'Clear','すべて解除');reset.type='button';reset.addEventListener('click',()=>{Object.keys(selected).forEach(k=>selected[k]=null);limit=4;render()});summary.append(count,reset);sec.append(summary);
    const grid=el('div','jt-finder-grid');sec.append(grid);const more=pair(el('button','jt-finder-more jt-polish-cta'),'VIEW MORE','さらに表示','jt-polish-en','jt-polish-jp');more.type='button';more.addEventListener('click',()=>{limit+=12;render();});sec.append(more,note('曲の分類は着想曲や演奏の特徴に基づく目安です（アレンジによって異なります）。カフェインは原材料表示に基づく分類です。価格・販売状況は商品ページでご確認ください。','Musical styles are indicative and may vary by arrangement. Caffeine categories are based on ingredients. Please check each product page for current price and availability.'));
    function render(){for(const[b,k,v]of buttons)b.setAttribute('aria-pressed',String(selected[k]===v));const chosen=Object.entries(selected).filter(([,v])=>v);
      try{const u=new URL(location.href);for(const g of groups){const k='jt-'+g.key;selected[g.key]?u.searchParams.set(k,selected[g.key]):u.searchParams.delete(k)}limit>4?u.searchParams.set('jt-limit',String(limit)):u.searchParams.delete('jt-limit');if(u.href!==location.href)history.replaceState(history.state,'',u)}catch{}
      const found=teas.filter(x=>chosen.every(([k,v])=>tags(x,k).includes(v)));grid.replaceChildren();count.replaceChildren();count.append(el('span','jt-finder-ja',chosen.length?`${found.length}種類のお茶`:`おすすめから表示（${teas.length}種類）`),el('span','jt-finder-en',chosen.length?`${found.length} teas found`:`${teas.length} teas to discover`));reset.disabled=!chosen.length;
      if(chosen.length){const active=el('span','jt-v33-active-filters',chosen.map(([,v])=>v).join(' / '));count.append(active)}
      if(!found.length)grid.append(pair(el('p','jt-finder-empty'),'No matching teas. Try removing a filter.','条件に合うお茶が見つかりませんでした。選択を1つ解除してお試しください。'));
      for(const x of found.slice(0,limit)){const match=chosen.map(([,v])=>v);const reason=match.length?match.join(' · '):unique([...tags(x,'moods'),...tags(x,'tastes')]).slice(0,2).join(' · ');grid.append(card(x,reason));}more.hidden=found.length<=limit;}
    sec.append(pair(link('',explore,'jt-finder-page-back'),'EXPLORE TEAS','ほかの方法でお茶を選ぶ'));
    if(anchor.id==='itemthumbs')anchor.before(sec);else anchor.after(sec);
    render();document.documentElement.classList.add('jt-finder-page');}
  /* Discovery extension: uses existing catalog, shared theme and only public availability. */
  const selectURL=explore+'?tea-selection=1', savedURL=explore+'?tea-collection=1', compareURL=savedURL+'&mode=compare';
  const params=new URLSearchParams(location.search);
  const view=path===explore?(params.get('tea-selection')==='1'?'selection':params.get('tea-collection')==='1'?'collection':''):'';
  const byId=new Map(valid.map(x=>[String(x.id),x]));
  const readList=k=>{try{return new Set(JSON.parse(localStorage.getItem(k)||'[]').map(String).filter(id=>byId.has(id)))}catch{return new Set()}};
  const favouritesKey='jtea-collection-favourites-v1'+jtNativePreviewPrefix,compareKey='jtea-collection-compare-v1'+jtNativePreviewPrefix;
  let fav=readList(favouritesKey), compare=new Set([...readList(compareKey)].slice(0,3)), collectionMode=params.get('mode')==='compare'?'compare':'favourites';
  const saveSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify([...v]));return true}catch{return false}};
  const idFrom=a=>{try{const u=new URL(a.href,location.origin);return (u.hostname===location.hostname||u.hostname==='www.jtea.shop'||u.hostname==='jtea.shop')&&jtNativePath(u.pathname).match(/^\/items\/(\d+)\/?$/)?.[1]}catch{return null}};
  const displayName=t=>t.title.replace(/\s*[（(][^）)]+[）)]$/,'');
  const announce=message=>{let n=q('#jt-discovery-status');if(!n){n=el('div','jt-discovery-status');n.id='jt-discovery-status';n.setAttribute('role','status');n.setAttribute('aria-live','polite');document.body.append(n)}n.textContent=message;n.classList.add('shown');clearTimeout(announce.timer);announce.timer=setTimeout(()=>n.classList.remove('shown'),2400)};
  function updateActionButtons(){for(const b of all('[data-jt-favourite]')){const on=fav.has(b.dataset.jtFavourite);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'お気に入りから削除 / Remove from favourites: ':'お気に入りに保存 / Save to favourites: ')+displayName(byId.get(b.dataset.jtFavourite)));if(b.classList.contains('jt-favourite-note')){b.title=on?'お気に入りから削除 / Remove from favourites':'お気に入りに保存 / Save to favourites';}else{b.replaceChildren();pair(b,on?'Saved':'Favourite',on?'保存済み':'お気に入り');}}
    for(const b of all('[data-jt-compare]')){const on=compare.has(b.dataset.jtCompare);b.setAttribute('aria-pressed',String(on));b.replaceChildren();pair(b,on?'Remove':'Compare',on?'比較から外す':'比較する');}
    for(const a of all('[data-jt-v33-compare]')){a.hidden=!compare.size;a.href=jtNativeURL(compareURL);a.replaceChildren();pair(a,compare.size>=2?'COMPARE':'ADD ONE',compare.size>=2?'比較表を見る（'+compare.size+'/3）':'あと1種類選ぶ（1/3）');if(compare.size<2)a.href=jtNativeURL(finderURL)}
    for(const n of all('[data-jt-collection-count]')){n.textContent=fav.size?String(fav.size):'';if(n.closest('.jt-header-fav-link'))n.hidden=!fav.size;}
    for(const a of all('.jt-header-fav-link')){const label='お気に入り（'+fav.size+'件） / Favourites ('+fav.size+')';a.setAttribute('aria-label',label);a.title=label;if(view==='collection'&&collectionMode==='favourites')a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
  }
  function toggleFav(id){if(!byId.has(id))return;const on=fav.has(id);on?fav.delete(id):fav.add(id);const saved=saveSet(favouritesKey,fav);updateActionButtons();refreshCollection();announce(saved?(on?'お気に入りから削除しました。':'音符でお気に入りに保存しました。'):'保存できませんでした。このページ内でのみ反映します。');
    if(!on&&saved){const n=q('#jt-discovery-status');n.append(link('お気に入りを見る',savedURL,'jt-v33-status-link'));clearTimeout(announce.timer);announce.timer=setTimeout(()=>n.classList.remove('shown'),5000)}
  }
  function toggleCompare(id){if(!byId.has(id))return;const on=compare.has(id);if(!on&&compare.size>=3){announce('比較できるお茶は3種類までです。');return}on?compare.delete(id):compare.add(id);const saved=saveSet(compareKey,compare);updateActionButtons();refreshCollection();announce(!saved?'比較リストを保存できませんでした。このページ内でのみ反映します。':on?'比較リストから削除しました。':compare.size>=2?'比較表で見比べることができます。':'あと1種類選ぶと比較できます。');if(saved&&compare.size>=2){const n=q('#jt-discovery-status');n.append(link('比較表を見る（'+compare.size+'/3）',compareURL,'jt-v33-status-link'));clearTimeout(announce.timer);announce.timer=setTimeout(()=>n.classList.remove('shown'),5000)}}
  function favouriteNote(){
    const ns='http://www.w3.org/2000/svg';
    const create=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e};
    const svg=create('svg',{viewBox:'0 0 24 24',width:'20',height:'20','aria-hidden':'true',focusable:'false'});
    const head=(x,y,rx,ry)=>create('ellipse',{cx:x,cy:y,rx,ry,transform:'rotate(-24 '+x+' '+y+')',class:'jt-note-head'});
    const single=create('g',{class:'jt-note-single'});
    single.append(create('path',{d:'M11.5 17.2V3.7 C12.7 7.9 18.9 7.2 18.4 12.5',class:'jt-note-stem'}),head(8,17.4,3.7,2.65));
    const duet=create('g',{class:'jt-note-duet'});
    duet.append(create('path',{d:'M8.9 19V8 M18.6 14V3.3',class:'jt-note-stem'}),create('path',{d:'M8.9 8 L18.6 3.3 L18.6 5.3 L8.9 10 Z',class:'jt-note-beam'}),head(5.9,19.1,3.35,2.35),head(15.6,14.1,3.35,2.35));
    svg.append(single,duet);return svg;
  }
  function favButton(id,icon=false){const b=el('button',icon?'jt-favourite-note':'jt-discovery-action');b.type='button';b.dataset.jtFavourite=id;if(icon)b.append(favouriteNote());b.addEventListener('click',ev=>{ev.stopPropagation();const rising=icon&&!fav.has(id);if(rising){b.classList.remove('jt-note-animate');b.classList.add('jt-note-animate');clearTimeout(b.jtNoteTimer);b.jtNoteTimer=setTimeout(()=>b.classList.remove('jt-note-animate'),450)}else b.classList.remove('jt-note-animate');toggleFav(id)});return b}
  function cmpButton(id){const b=el('button','jt-discovery-action');b.type='button';b.dataset.jtCompare=id;b.addEventListener('click',ev=>{ev.stopPropagation();toggleCompare(id)});return b}
  function actionRow(id,includeFav=true){const d=el('div','jt-discovery-actions');if(includeFav)d.append(favButton(id));d.append(cmpButton(id));if(includeFav)d.append(collectionLink(),compareShortcut());return d}
  function collectionLink(){return pair(link('',savedURL,'jt-discovery-action jt-collection-link'),'Favourites','お気に入りを見る');}
  function compareShortcut(){const a=link('',compareURL,'jt-discovery-action jt-v33-compare-cta');a.dataset.jtV33Compare='';a.hidden=true;return a}
  function collectionCTA(){const d=el('div','jt-collection-shortcut');d.append(collectionLink(),compareShortcut());return d}
  function enhancedCard(t,reason,live){const host=el('article','jt-discovery-card');host.dataset.teaId=t.id;host.append(card(t,reason),favButton(String(t.id),true));if(live?.price){host.append(el('span','jt-discovery-price','¥'+Number(live.price).toLocaleString('ja-JP')))}host.append(actionRow(String(t.id),false));return host}
  /* Native item cards and product page: separate control siblings, never nest a button inside a link/form. */
  function decorate(){if(view||!currentStylesReady())return;
    for(const b of all('#itemthumbs .item-box,.jt-finder .jt-finder-card')){
      if(b.dataset.jtDiscoveryDecorated)continue;const a=b.matches('a')?b:q('a[href*="/items/"]',b);const id=a&&idFrom(a);if(!id||!byId.has(id))continue;
      b.dataset.jtDiscoveryDecorated='1';
      if(b.matches('a')){const wrap=el('article','jt-discovery-card');b.before(wrap);wrap.append(b,favButton(id,true),actionRow(id,false));}
      else{b.classList.add('jt-native-discovery-card');b.append(favButton(id,true));const actions=el('div','jt-native-compare');actions.append(cmpButton(id));b.append(actions);}
    }
    const m=path.match(/^\/items\/(\d+)$/);if(m&&byId.has(m[1])&&!q('.jt-product-discovery')){const anchor=q('#purchase_form');if(anchor){const host=el('div','jt-product-discovery');host.append(actionRow(m[1]));anchor.after(host)}}
    const fs=q('.jt-finder-summary');if(fs&&!q('.jt-collection-shortcut',fs)){const d=collectionCTA();fs.append(d)}
    updateActionButtons();
  }
  function addDiscoveryNav(){for(const a of all('.jt-finder-nav > a')){const li=a.parentElement,ul=li.parentElement;if(!ul||q(':scope > .jt-discovery-nav',ul))continue;let after=li;for(const [url,en,ja] of [[selectURL,"Today's Selection",'今日のおすすめ'],[savedURL,'My Favourites','お気に入り'],[compareURL,'Compare Teas','お茶を比較する']]){const n=el('li',(li.className||'').replace(/\bjt-finder-nav\b/g,'')+' jt-discovery-nav');const b=pair(link('',url,a.className||''),en,ja,'jt-v10-nav-en','jt-v10-nav-ja');b.dataset.jtV10Nav='1';b.setAttribute('aria-label',en+' / '+ja);n.append(b);after.after(n);after=n;}}
    if(path===explore&&!isDedicated()&&!view)for(const a of all('.jt-finder-category > a')){const li=a.parentElement,ul=li.parentElement;if(q(':scope > .jt-discovery-category',ul))continue;let after=li;for(const [url,en,ja] of [[selectURL,"Today's Selection",'今日のおすすめ'],[savedURL,'My Favourites','お気に入り'],[compareURL,'Compare Teas','お茶を比較する']]){const n=el('li',(li.className||'').replace(/\bjt-finder-category\b/g,'')+' jt-discovery-category');const b=pair(link('',url),' '+en,ja,'jtea-subcat-en','jtea-subcat-jp');b.dataset.jtV8Category='1';b.dataset.jteaSubcat='true';n.append(b);after.after(n);after=n;}}
  }
  const cache=new Map();
  function nativeStock(t){const native=all('#itemthumbs .item-box').find(n=>idFrom(q('a[href*="/items/"]',n)||{})===t.id);if(!native)return null;
    const unavailable=!!q('.soldout,.soldOut,.sold-out,.item_soldout,.item-soldout',native)||/SOLD OUT|売り切れ/.test(native.textContent);
    if(unavailable)return {available:false};return null; // Positive availability requires the real product page.
  }
  async function liveStock(t,timeout=4500){const id=String(t.id),key='jtea-stock-v38:'+jtNativePreviewPrefix+':'+id+':'+(q('select[name="data[UserCurrency][currency_code]"]')?.value||'JPY');const hit=cache.get(key);if(hit&&hit.expires>Date.now())return hit.promise;if(hit)cache.delete(key);
    let entry;try{entry=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}/* QA: ignore session cache so delayed responses are exercised on each new page. */
    const native=nativeStock(t);if(native)return native;
    const promise=(async()=>{const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);try{
      const response=await fetch(jtNativeURL('/items/'+id),{credentials:jtNativePreviewPrefix?'same-origin':'omit',cache:'no-cache',signal:controller.signal});if(!response.ok)return {available:null,error:true};const responseText=await response.text();await new Promise(resolve=>setTimeout(resolve,6000));if(controller.signal.aborted)return {available:null,error:true};const doc=new DOMParser().parseFromString(responseText,'text/html');
      const status=q('.stockStatus',doc),button=q('#purchase_form .purchaseButton__btn--addToCart',doc),amount=q('meta[property="product:price:amount"]',doc)?.content,currency=q('meta[property="product:price:currency"]',doc)?.content,localCurrency=q('select[name="data[UserCurrency][currency_code]"]')?.value;
      if(!status)return {available:null,error:true};const sold=status.classList.contains('soldOut')||status.classList.contains('noStock')||/SOLD OUT|売り切れ/.test(status.textContent);const available=sold?false:status.classList.contains('hasStock')&&button&&!button.disabled&&!button.hidden&&!/display\s*:\s*none/i.test(button.getAttribute('style')||'')?true:null;if(available===null)return {available:null,error:true};const result={available,price:available&&(!localCurrency||localCurrency==='JPY')&&currency==='JPY'&&/^\d+(?:\.0+)?$/.test(amount||'')?Number(amount):null,at:Date.now()};
      try{sessionStorage.setItem(key,JSON.stringify(result))}catch{}return result;
    }catch{return {available:null,error:true}}finally{clearTimeout(timer)}})();cache.set(key,{promise,expires:Date.now()+15000});promise.then(v=>{const entry=cache.get(key);if(entry?.promise===promise)entry.expires=Date.now()+(v.at?900000:15000)});return promise;
  }
  async function validated(ranked,limit=3,timeout=4500){const candidates=unique(ranked.map(x=>String(x.id))).map(id=>byId.get(id)).filter(Boolean).slice(0,9);const out=[];
    for(let i=0;i<candidates.length&&out.length<limit;i+=3){const batch=candidates.slice(i,i+3);const results=await Promise.all(batch.map(async t=>({t,live:await liveStock(t,timeout)})));for(const r of results)if(r.live.available&&out.length<limit)out.push(r)}return out}
  const Dates=window.JTEADates;
  let dailyPromise=null,dailyKey='',dailyRetryAfter=0;
  function dailyData(){const day=Dates.today(),occ=Dates.occasion(),key=day+'|'+occ;if(dailyPromise&&dailyKey===key&&(!dailyRetryAfter||Date.now()<dailyRetryAfter))return dailyPromise;dailyKey=key;dailyRetryAfter=0;const r=Dates.select(valid,day,occ);dailyPromise=validated([...r.choices,...(r.ranked||[])],3,15000).then(results=>{if(!results.length)dailyRetryAfter=Date.now()+60000;return {r,results,day,occ,key}});return dailyPromise}
  const occasionNames={'朝・午前':['朝のひととき','Morning'],'午後':['午後の休息','Afternoon'],'夕暮れ':['夕暮れのひととき','Dusk'],'夜':['静かな夜','Evening']};
  function dateLabel(d){return d.replaceAll('-',' / ')}
  function homeSelection(){if(path!=='/'||q('#jt-home-cup')||!Dates)return;const anchor=q('#pagetopAnchor #collections');if(!anchor)return;
    const host=el('section','jt-home-cup');host.id='jt-home-cup';host.hidden=false;const pending=el('div','jt-cup-intro');pending.style.gridColumn='1/-1';pending.append(pair(el('h2','jt-polish-heading'),'TODAY’S TEA','今日の一杯。','jt-polish-en','jt-polish-jp'),pair(el('p','jt-finder-empty'),'Finding today’s tea…','今日の一杯を探しています。'));host.append(pending);anchor.after(host);dailyData().then(({r,results,day,occ})=>{if(!host.isConnected)return;if(!results.length){pending.lastElementChild.replaceChildren();pair(pending.lastElementChild,'Please try again shortly.','ただいま確認中です。少しお待ちください。');return;}const {t,live}=results[0];const text=el('div','jt-cup-intro');text.append(pair(el('h2','jt-polish-heading'),'TODAY’S TEA','今日の一杯。','jt-polish-en','jt-polish-jp'),pair(el('p','jt-cup-context'),r.event?r.event.en:occasionNames[occ][1],r.event?r.event.label+'におすすめ':occasionNames[occ][0]+'におすすめ'));
      const photo=link('',t.url,'jt-cup-photo');const img=el('img');img.src=t.image;img.alt=t.title;img.loading='lazy';img.decoding='async';img.width=360;img.height=240;photo.append(img);
      const info=el('div','jt-cup-info');const a=link(displayName(t),t.url,'jt-finder-name');a.lang='en';const ja=el('span','jt-finder-subtitle',t.subtitle),en=el('span','jt-finder-subtitle-en',t.subtitleEn||'');ja.lang='ja';en.lang='en';info.append(a,ja,en);if(live.price)info.append(el('span','jt-discovery-price','¥'+Number(live.price).toLocaleString('ja-JP')));
      host.replaceChildren(text,photo,info,cta('今の時間に合うお茶を見る',"TODAY’S SELECTION",selectURL));host.hidden=false;});
  }
  function discoveryHeader(en,ja){const header=q('#category-header'),title=header&&q('.category-title',header),bread=header&&q('.breadcrumb',header);if(!title||!bread)return false;
    if(!title.dataset.jtDiscoveryTitle){title.dataset.jtDiscoveryTitle='1';title.replaceChildren();pair(title,en,ja,'jt-finder-header-en','jt-finder-header-ja');let current=bread.lastElementChild;if(current)current.replaceChildren(link('Explore Teas お茶を選ぶ',explore,'breadcrumb__link'));const leaf=el('li','breadcrumb__child');leaf.append(el('span','breadcrumb__notlink',en+' '+ja));bread.append(leaf);document.title=ja+' | JAZZ & TEA｜Online Shop'}
    return true;
  }
  function discoverySection(id,en,ja,description,descEn){const anchor=q('#itemthumbs');if(!anchor||q('#'+id)||!discoveryHeader(en,ja))return null;const sec=el('section','jt-finder jt-discovery-page');sec.id=id;const lead=el('p','jt-finder-intro jt-discovery-lead',description);const translation=el('span','jt-finder-en',descEn);translation.lang='en';lead.append(translation);sec.append(lead);anchor.before(sec);document.documentElement.classList.add('jt-finder-page','jt-discovery-page-active');return sec;}
  function selectionPage(){if(view!=='selection'||!Dates)return;const sec=discoverySection('jt-selection-page',"TODAY’S SELECTION",'今日のおすすめ','今の時間に寄り添う、今日の3杯。','Three teas for this moment.');if(!sec)return;
    const context=el('p','jt-selection-context');const grid=el('div','jt-finder-grid jt-discovery-three');const loading=pair(el('p','jt-finder-empty'),'Finding teas for this moment…','今の時間に合うお茶を探しています。');grid.append(loading);const footer=el('div','jt-selection-footer');const actions=el('nav','jt-selection-footer-actions');actions.setAttribute('aria-label','お茶を探す・保存したお茶 / Explore and saved teas');const saved=cta('保存したお茶','MY COLLECTION',savedURL);saved.classList.add('jt-selection-secondary');actions.append(saved,cta('ほかのお茶を探す','FIND YOUR TEA',finderURL));footer.append(note('日付と時間帯に合わせて自動更新。季節や記念日も考慮しています。','Updated automatically by date, time and seasonal occasions.'),actions);sec.append(context,grid,footer);
    dailyData().then(({r,results,day,occ})=>{context.replaceChildren();pair(context,dateLabel(day)+' · '+occasionNames[occ][1],r.event?r.event.label+'｜'+r.event.description:occasionNames[occ][0]+'におすすめ');grid.replaceChildren(...results.map(({t,live})=>enhancedCard(t,r.reason(t).filter(Boolean).slice(0,2).join(' · '),live)));if(!results.length)grid.append(pair(el('p','jt-finder-empty'),'No available teas could be confirmed.','現在、販売状況を確認できるおすすめのお茶がありません。'));updateActionButtons();});
  }
  function rankSimilar(current){return teas.filter(x=>x.id!==current.id).map(t=>{const taste=tags(t,'tastes').filter(v=>tags(current,'tastes').includes(v));const mood=tags(t,'moods').filter(v=>tags(current,'moods').includes(v));const genre=tags(t,'genres').filter(v=>tags(current,'genres').includes(v));const colour=tags(t,'colors').filter(v=>tags(current,'colors').includes(v));return{t,taste,mood,genre,colour,score:taste.length*4+mood.length*2+genre.length*2+colour.length}}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||String(a.t.id).localeCompare(String(b.t.id)))}
  function relatedV18(){const m=path.match(/^\/items\/(\d+)$/);if(!m)return;const previous=q('.jt-finder-related');if(previous?.dataset.jtDiscoveryRelated==='32')return;if(previous)previous.remove();const current=byId.get(m[1]);const anchor=q('#relatedItems-title')||q('#viewhistoryBox');if(!current||!anchor)return;
    const rank=rankSimilar(current);if(!rank.length)return;const sec=el('section','jt-finder-related');sec.dataset.jtDiscoveryRelated='32';sec.hidden=true;anchor.before(sec);
    validated(rank.map(x=>x.t)).then(results=>{if(!results.length||!sec.isConnected)return;intro(sec,'SIMILAR TEAS','このお茶がお好きな方へ。','香りや味わい、音楽の雰囲気が響き合う一杯。','Teas with similar aromas, flavours and musical moods.');const grid=el('div','jt-finder-grid jt-discovery-three');for(const {t,live} of results){const x=rank.find(y=>y.t.id===t.id);grid.append(enhancedCard(t,unique([...x.taste,...x.mood,...x.genre]).slice(0,2).join(' · '),live))}sec.append(grid,collectionCTA(),note('価格・販売状況は各商品ページでご確認ください。','See each product page for current price and availability.'));sec.hidden=false;updateActionButtons()});
  }
  function compareTable(){const wrap=el('div','jt-compare-scroll'),table=el('table','jt-compare-table');const items=[...compare].map(id=>byId.get(id)).filter(Boolean);const head=el('tr');head.append(el('th','','お茶 / Tea'));for(const t of items){const th=el('th');const a=link('',t.url,'jt-compare-product');const img=el('img');img.src=t.image;img.alt=t.title;img.loading='lazy';a.append(img,el('span','',displayName(t)));th.append(a,cmpButton(t.id));head.append(th)}const thead=el('thead');thead.append(head);table.append(thead);const body=el('tbody');
    for(const [ja,en,k] of [['味わい','Flavour','subtitle'],['香り・味わい','Notes','tastes'],['音楽のスタイル','Style','genres'],['カフェイン','Caffeine','caffeine'],['おすすめの時間','Occasion','occasions'],['価格（参考）','Price (check product)','price']]){
      const row=el('tr'),label=pair(el('th'),en,ja);label.scope='row';row.append(label);for(const t of items){const td=el('td');if(k==='price'){td.textContent='確認中 / Checking…';liveStock(t).then(v=>{td.textContent=v.available&&v.price?'¥'+v.price.toLocaleString('ja-JP'):'商品ページで確認';if(!v.available)td.append(el('small','','Check product page'))})}else if(k==='subtitle'){td.textContent=t.subtitle;td.append(el('small','',t.subtitleEn||''))}else{const v=tags(t,k);td.textContent=v.join('、')||'—';const trans=v.map(x=>english[x]).filter(Boolean);if(trans.length)td.append(el('small','',trans.join(' / ')))}row.append(td)}body.append(row)}table.append(body);wrap.append(table);return wrap}
  function refreshCollection(){const sec=q('#jt-collection-page');if(!sec)return;const panel=q('#jt-collection-panel',sec);if(!panel)return;for(const b of all('[data-jt-saved-view]',sec)){b.setAttribute('aria-pressed',String(b.dataset.jtSavedView===collectionMode));b.replaceChildren();pair(b,b.dataset.jtSavedView==='favourites'?'Favourites':'Compare',b.dataset.jtSavedView==='favourites'?'お気に入り（'+fav.size+'）':'比較する（'+compare.size+'/3）')}
    panel.replaceChildren();if(collectionMode==='compare'){if(compare.size){if(compare.size===1)panel.append(pair(el('p','jt-finder-empty'),'Select one more tea to compare.','あと1種類選ぶと比較できます。'));else panel.append(note('横にスクロールすると、選んだお茶を比較できます。','Scroll horizontally to compare selected teas.'));panel.append(compareTable())}else panel.append(pair(el('p','jt-finder-empty'),'Select up to three teas to compare.','商品ページやおすすめの「比較する」から、最大3種類を追加してください。'))}
    else if(fav.size){const grid=el('div','jt-finder-grid');for(const id of fav){const t=byId.get(id);if(t)grid.append(enhancedCard(t))}panel.append(grid);
      const seed=byId.get([...fav].at(-1)),rank=seed?rankSimilar(seed).filter(x=>!fav.has(x.t.id)):[];if(rank.length){const block=el('section','jt-saved-related');const list=el('div','jt-finder-grid jt-discovery-three');block.hidden=true;panel.append(block);validated(rank.map(x=>x.t)).then(results=>{if(!results.length||!block.isConnected)return;intro(block,'DISCOVER MORE','お気に入りに似たお茶。','保存したお茶に近い香りや音楽の個性から。','Discover teas with similar flavours and musical character.');for(const {t,live} of results){const x=rank.find(y=>y.t.id===t.id);list.append(enhancedCard(t,unique([...x.taste,...x.mood]).slice(0,2).join(' · '),live))}block.append(list);block.hidden=false;updateActionButtons()})}
    }
    else panel.append(pair(el('p','jt-finder-empty'),'Tap the musical note on a tea to save it here.','お茶の写真右上の音符を押すと、ここに保存されます。'));
    updateActionButtons();
  }
  function collectionPage(){if(view!=='collection')return;const sec=discoverySection('jt-collection-page','MY TEA COLLECTION','お気に入り・比較','気になるお茶を保存し、味わいや香りを見比べて。','Save teas you love and compare their individual character.');if(!sec)return;const tabs=el('div','jt-collection-tabs');for(const [mode,en,ja] of [['favourites','Favourites','お気に入り'],['compare','Compare','比較する']]){const b=pair(el('button','jt-discovery-action'),en,ja);b.type='button';b.dataset.jtSavedView=mode;b.onclick=()=>{collectionMode=mode;try{history.replaceState(history.state,'',jtNativeURL(mode==='compare'?compareURL:savedURL))}catch{}refreshCollection();};tabs.append(b)}sec.append(tabs,el('div','jt-collection-panel'),note('保存は現在のブラウザ内のみ。有効な販売状況・価格は商品ページでご確認ください。','Saved in this browser only. Check each product page for availability and current price.'),cta('お茶を探す','FIND YOUR TEA',finderURL));q('.jt-collection-panel',sec).id='jt-collection-panel';refreshCollection();}
  // A single, always-available shortcut next to the original BASE cart.
  function headerFavourite(){
    if(!currentStylesReady())return;
    const cart=q('#mainHeader #basenav #baseMenu .cart');if(!cart||q('.jt-header-fav-item',cart.parentElement))return;
    const li=el('li','jt-header-fav-item'),a=link('',savedURL,'jt-header-fav-link');a.setAttribute('aria-label','お気に入り / Favourites');if(view==='collection'&&collectionMode==='favourites')a.setAttribute('aria-current','page');
    const svg=favouriteNote();const single=svg.querySelector('.jt-note-single');if(single)single.remove();svg.classList.add('jt-header-fav-icon');svg.setAttribute('width','19');svg.setAttribute('height','19');
    const count=el('span','jt-header-fav-count');count.dataset.jtCollectionCount='';count.setAttribute('aria-hidden','true');count.hidden=true;
    const disc=el('span','jt-header-fav-disc');disc.append(svg);a.append(disc,count);li.append(a);cart.before(li);cart.parentElement.classList.add('jt-header-cart-pair');
  }
  // Stock checks download product HTML; do not start them before readers approach the section.
  const deferredSections=new WeakSet();
  function nearViewport(anchor,callback){
    if(!anchor||deferredSections.has(anchor))return;
    deferredSections.add(anchor);
    if(!('IntersectionObserver' in window)){callback();return}
    const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();callback()}},{rootMargin:'850px 0px'});
    io.observe(anchor);
  }
  function lazyHome(){if(path!=='/'||!Dates||q('#jt-home-cup'))return;if(q('#pagetopAnchor #collections')){homeSelection();return}if(!lazyHome.observer){lazyHome.observer=new MutationObserver(()=>{if(!q('#pagetopAnchor #collections'))return;lazyHome.observer.disconnect();lazyHome.observer=null;homeSelection()});lazyHome.observer.observe(document.body,{childList:true,subtree:true})}}
  function lazyRelated(){const m=path.match(/^\/items\/(\d+)$/);if(m&&byId.has(m[1]))nearViewport(q('#relatedItems-title')||q('#viewhistoryBox'),relatedV18)}
  function fixAwardLink(){
    for(const a of all('a[href]')){
      let url;try{url=new URL(a.getAttribute('href'),location.href)}catch{continue}
      if(/^(www\.)?jtea\.shop$/.test(url.hostname)&&url.pathname.replace(/\/$/,'')==='/categories/127152550'){
        url.pathname='/items/127152550';a.href=url.href;
        if(!a.textContent.trim()&&!a.getAttribute('aria-label'))a.setAttribute('aria-label','C’est si Bon（セ・シ・ボン）｜商品を見る');
        const img=q('img',a);if(img&&!img.alt)img.alt='C’est si Bon（セ・シ・ボン）';
      }
    }
  }

  /* v58: opt-in live product matches on the existing native search inputs.
     Native submission, search aliases, price calculation and checkout remain unchanged. */
  const foldSearch=v=>String(v||'').normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\p{Script=Latin}\p{M}*/gu,c=>c.normalize('NFD').replace(/\p{M}/gu,'')).toLowerCase().replace(/[^\p{L}\p{N}ー]/gu,'');
  function inputSuggestions(){
    if(inputSuggestions.ready)return;
    inputSuggestions.ready=true;
    const selector=':is(#searchform,#search2,.searchformobile,.jt-side-search) input[name="q"]';
    const results=el('div','jt-v58-live-suggestions');results.id='jt-v58-live-suggestions';
    results.hidden=true;results.setAttribute('aria-label','商品候補 / Product suggestions');
    const css=el('style');css.textContent=`
      #jt-v58-live-suggestions[hidden]{display:none!important}
      #jt-v58-live-suggestions{position:fixed!important;z-index:2147483647;box-sizing:border-box;overflow:auto;overscroll-behavior:contain;background:#f9f7f3;border:1px solid #b9a477;box-shadow:0 5px 20px #201a1520;padding:4px;font-family:Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;color:#2d2822}
      #jt-v58-live-suggestions a.jt-v58-suggestion{display:grid!important;grid-template-columns:58px minmax(0,1fr);align-items:center;gap:10px;padding:9px;color:inherit;text-decoration:none;border-bottom:1px solid #d9cdb8;min-height:66px;box-sizing:border-box;text-align:left;white-space:normal}
      #jt-v58-live-suggestions a:last-child{border-bottom:0}
      #jt-v58-live-suggestions a:hover,#jt-v58-live-suggestions a:focus-visible{background:#eee7db;outline:1px solid #91733d;outline-offset:-2px}
      #jt-v58-live-suggestions img{width:58px;height:58px;object-fit:cover;display:block}
      #jt-v58-live-suggestions .jt-v58-copy{min-width:0;display:grid;gap:3px}
      #jt-v58-live-suggestions .jt-v58-name{font-size:14px;line-height:1.35;overflow-wrap:anywhere;color:#2d2822}
      #jt-v58-live-suggestions .jt-v58-kana{font-size:11px;line-height:1.4;color:#695c45}
      #jt-v58-live-suggestions .jt-v58-price{font-size:13px;line-height:1.4;font-variant-numeric:lining-nums tabular-nums}
      #jt-v58-live-suggestions .jt-v58-no-photo{width:58px;height:58px}
    `;css.id='jt-v58-suggestions-style';document.head.append(css);document.body.append(results);
    let active=null, timer=0, revision=0, composing=false;
    function belongs(input){if(!input?.matches?.(selector)||!input.form)return false;try{const u=new URL(input.form.action,location.href);return u.origin===location.origin&&jtNativePath(u.pathname).replace(/\/$/,'')==='/search'&&input.form.method.toLowerCase()==='get'}catch{return false}}
    function close(){clearTimeout(timer);revision++;active=null;results.hidden=true;results.replaceChildren();if(results.parentElement!==document.body)document.body.append(results)}
    function position(){if(!active||results.hidden)return;const r=active.getBoundingClientRect(),vv=window.visualViewport,top=vv?.offsetTop||0,left=vv?.offsetLeft||0,w=vv?.width||innerWidth,h=vv?.height||innerHeight;
      if(!r.width||!r.height||r.bottom<=top||r.top>=top+h){close();return}
      const width=Math.min(Math.max(r.width,270),390,w-16),x=Math.max(left+8,Math.min(r.left,left+w-width-8)),below=top+h-r.bottom-12,above=r.top-top-12,down=below>=Math.min(230,above);
      Object.assign(results.style,{width:width+'px',left:x+'px',maxHeight:Math.max(60,Math.min(340,down?below:above))+'px',top:down?r.bottom+5+'px':'auto',bottom:down?'auto':innerHeight-r.top+5+'px'});
    }
    function render(input){
      if(!belongs(input))return;const term=input.value.trim(),normal=foldSearch(term);if(!normal){close();return}
      if(active&&active!==input)close();active=input;const stamp=++revision;
      const tokens=term.split(/\s+/u).map(foldSearch).filter(Boolean);
      const ranked=valid.map(t=>{const name=foldSearch(t.title),music=foldSearch(t.music),fields=[name,music,foldSearch(t.subtitle),foldSearch(t.subtitleEn)];const score=name===normal?100:name.includes(normal)?80:music.includes(normal)?55:fields.some(x=>x.includes(normal))?25:tokens.every(x=>fields.some(f=>f.includes(x)))?20:0;return {t,score}}).filter(x=>x.score).sort((a,b)=>b.score-a.score||a.t.title.localeCompare(b.t.title)).slice(0,8);
      if(!ranked.length){close();return}
      const menu=input.closest('nav.hc-offcanvas-nav');const host=menu||document.body;if(results.parentElement!==host)host.append(results);results.replaceChildren();results.hidden=false;
      for(const {t} of ranked){
        const a=link('',t.url,'jt-v58-suggestion'),pic=/^https:\/\//.test(t.image||'')&&!/\/no_image\./i.test(t.image)?el('img'):el('span','jt-v58-no-photo');if(pic.tagName==='IMG'){pic.src=t.image;pic.alt='';pic.width=58;pic.height=58;pic.decoding='async'}
        const copy=el('span','jt-v58-copy'),name=t.title.match(/^(.+?)\s*[（(]([^）)]+)[）)]$/);copy.append(el('span','jt-v58-name',name?name[1]:t.title));if(name)copy.append(el('span','jt-v58-kana',name[2]));
        const price=el('span','jt-v58-price','価格確認中 / Checking…');copy.append(price);a.append(pic,copy);results.append(a);
        // Existing live stock reader verifies actual BASE price, never alters totals.
        liveStock(t,12000).then(v=>{if(stamp!==revision||!price.isConnected)return;price.replaceChildren();if(v.available&&v.price){price.textContent='¥'+Number(v.price).toLocaleString('ja-JP')}else price.textContent='商品ページで確認 / View product'});
      }
      position();
    }
    function schedule(input){clearTimeout(timer);timer=setTimeout(()=>render(input),300)}
    document.addEventListener('input',e=>{if(belongs(e.target)&&!composing&&!e.isComposing)schedule(e.target)});
    document.addEventListener('compositionstart',e=>{if(belongs(e.target))composing=true});
    document.addEventListener('compositionend',e=>{if(belongs(e.target)){composing=false;schedule(e.target)}});
    document.addEventListener('focusin',e=>{if(belongs(e.target))schedule(e.target);else if(!results.contains(e.target))close()});
    document.addEventListener('focusout',e=>{if(e.target===active||results.contains(e.target))setTimeout(()=>{if(document.activeElement!==active&&!results.contains(document.activeElement))close()},0)});
    document.addEventListener('pointerdown',e=>{if(active&&!results.contains(e.target)&&!belongs(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&e.target===active&&!results.hidden){e.preventDefault();results.querySelector('a')?.focus()}else if(e.key==='Escape'&&active){const input=active;close();if(document.activeElement!==input){input.focus();clearTimeout(timer)}}});
    document.addEventListener('submit',e=>{if(active&&e.target===active.form)close()});
    window.addEventListener('resize',position,{passive:true});window.addEventListener('scroll',position,{passive:true,capture:true});window.visualViewport?.addEventListener('resize',position,{passive:true});window.visualViewport?.addEventListener('scroll',position,{passive:true});
  }
  function searchCandidatesV33(){
    if(path!=='/search')return;const empty=q('section.noItems'),heading=empty&&q('.noItemsMessage',empty);if(!empty||!heading)return;
    const term=new URLSearchParams(location.search).get('q')||'';
    const fold=foldSearch;
    const tokens=term.trim().split(/\s+/u).map(fold).filter(Boolean);const compact=fold(term);
    const ranked=tokens.length?valid.map(t=>{const name=fold(t.title),fields=[t.title,t.subtitle,t.subtitleEn,t.music,...groups.flatMap(g=>tags(t,g.key))].map(fold);const whole=fields.join(' ');return {t,ok:tokens.every(x=>whole.includes(x))||fields.some(x=>x.includes(compact)),score:(name===compact?100:name.includes(compact)?50:0)+tokens.filter(x=>name.includes(x)).length*10}}).filter(x=>x.ok).sort((a,b)=>b.score-a.score||a.t.title.localeCompare(b.t.title,'ja')):[];
    let suggestions=q('.jt-search-suggestions',empty);
    if(!suggestions){suggestions=el('div','jt-search-suggestions');heading.after(suggestions)}
    if(!suggestions)return;
    if(suggestions.dataset.jtV36Query!==term||(!suggestions.querySelector('a[href*="/items/"]')&&ranked.length)){suggestions.dataset.jtV36Query=term;const links=ranked.slice(0,12).map(({t})=>link(t.title,t.url));suggestions.replaceChildren(...links);if(ranked.length>12)suggestions.append(note('候補のうち12件を表示しています。検索語を追加すると絞り込めます。','Showing 12 suggestions. Add search terms to narrow the results.'));if(!ranked.length)heading.replaceChildren(pair(el('span'),'NO MATCHING TEAS','一致する候補がありません。検索語を変えてお試しください。','jt-v9-heading-en','jt-v9-heading-ja'));}
    const links=all('a[href*="/items/"]',suggestions).map(a=>({a,t:byId.get(idFrom(a))})).filter(x=>x.t);
    if(!links.length)return;if(heading.nextElementSibling!==suggestions)heading.after(suggestions);const duplicate=q('h3',suggestions);if(duplicate&&/SUGGESTED TEAS/.test(duplicate.textContent))duplicate.hidden=true;
    if(heading.dataset.jtV33Match!==String(ranked.length)||!heading.textContent.includes(term+'」に近いお茶が')){heading.dataset.jtV33Match=String(ranked.length);heading.replaceChildren();pair(heading,'SUGGESTED TEAS','「'+term+'」に近いお茶が'+ranked.length+'件あります','jt-v9-heading-en','jt-v9-heading-ja')}
    for(const {a,t} of links){if(a.dataset.jtV33Candidate)continue;a.dataset.jtV33Candidate='1';a.classList.add('jt-v33-candidate');const img=el('img','jt-v33-candidate-photo');img.src=t.image;img.alt='';img.loading='lazy';img.width=88;img.height=66;const copy=el('span','jt-v33-candidate-copy');copy.append(el('strong','',t.title),el('span','',t.subtitle),el('small','','商品を見る / View product'));// v40: PC uses the existing catalogue's bilingual hierarchy. The original mobile copy is unchanged.
      const desktop=el('span','jt-v40-candidate-desktop');
      const title=t.title.match(/^(.+?)\s*[（(]([^）)]+)[）)]$/);
      const name=el('span','jt-v40-candidate-name',title?title[1]:t.title);name.lang='en';desktop.append(name);
      if(title){const kana=el('span','jt-v40-candidate-kana',title[2]);kana.lang='ja';desktop.append(kana)}
      if(t.subtitle){const ja=el('span','jt-v40-candidate-ja',t.subtitle);ja.lang='ja';desktop.append(ja)}
      if(t.subtitleEn){const en=el('span','jt-v40-candidate-en',t.subtitleEn);en.lang='en';desktop.append(en)}
      desktop.append(el('small','jt-v40-candidate-link','商品を見る / View product'));
      a.replaceChildren(img,copy,desktop)}
  }
  function discoveryRun(){if(!currentStylesReady())return;searchCandidatesV33();inputSuggestions();fixAwardLink();headerFavourite();addDiscoveryNav();lazyHome();selectionPage();collectionPage();lazyRelated();decorate()}
  // Native pagination and Finder filtering add cards after initial render.
  let discoveryTimer;const observer=new MutationObserver(records=>{if(!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.item-box,.jt-finder-card,.jt-finder-nav')||n.querySelector?.('.item-box,.jt-finder-card,.jt-finder-nav')))))return;clearTimeout(discoveryTimer);discoveryTimer=setTimeout(()=>{headerFavourite();addDiscoveryNav();decorate()},70)});observer.observe(document.body,{childList:true,subtree:true});
  if(path==='/search'){const section=q('section.noItems');if(section&&window.MutationObserver){let timer;new MutationObserver(rs=>{if(!rs.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('.jt-search-suggestions')||n.querySelector?.('.jt-search-suggestions')))))return;clearTimeout(timer);timer=setTimeout(searchCandidatesV33,90)}).observe(section,{childList:true,subtree:true})}}
  window.addEventListener('storage',ev=>{if([favouritesKey,compareKey].includes(ev.key)){fav=readList(favouritesKey);compare=new Set([...readList(compareKey)].slice(0,3));updateActionButtons();refreshCollection()}});
  // A visible date/time change refreshes the highlighted cup and the dedicated selection.
  function refreshDaily(){if(!Dates||dailyKey===''||(dailyKey===Dates.today()+'|'+Dates.occasion()&&(!dailyRetryAfter||Date.now()<dailyRetryAfter)))return;const home=q('#jt-home-cup');if(home){home.remove();homeSelection()}const selection=q('#jt-selection-page');if(selection){selection.remove();selectionPage()}}
  setInterval(refreshDaily,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshDaily()});

  function run(){
    if(!valid.length)return;
    finderURL=nativeFinderPath()||finderURL;
    // Keep old bookmarked Finder links working, but leave the normal A–Z page untouched.
    if(path===music && location.hash==='#jtea-tea-finder'){location.replace(jtNativeURL(finderURL));return;}
    if(!styles())return;addNav();categoryCards();
    if(isDedicated()&&!view)finder();
    discoveryRun();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
  setTimeout(run,700);setTimeout(run,1800);
})();

/* v31 — first-lesson merchandising uses the established product page grammar.
   Scoped to item 171006352. Native form, live title/price/stock/payment/shipping,
   gallery, modal controls, and original booking anchor are retained. */
(()=>{
 'use strict';
 const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)];
 const node=(tag,cls,text,lang)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;if(lang)e.lang=lang;return e};
 const lessonURL=/^\/items\/171006352\/?$/;
 const css=`
html body :is(#itemthumbs,#relatedItems,#viewhistoryBox) a[href*="/items/171006352"] span.preOrder.jt-lesson-badge{
 display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;
 width:max-content!important;max-width:100%!important;align-self:flex-start!important;box-sizing:border-box!important;height:auto!important;min-height:0!important;
 padding:5px 10px!important;margin:7px 0 0!important;
 border:1px solid #b9a477!important;border-radius:2px!important;background:#f9f7f3!important;
 color:#514532!important;font:400 12px/1.5 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;
 letter-spacing:.04em!important;text-align:left!important;box-shadow:none!important;white-space:normal!important;
}
html body span.preOrder.jt-lesson-badge .jt-lesson-badge-en{font:400 11px/1.4 Vollkorn,serif!important;letter-spacing:.055em!important;color:#806631!important}
html body span.preOrder.jt-lesson-badge .jt-lesson-badge-ja{font:400 12px/1.5 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;color:#514532!important}
html body :is(#itemthumbs,#relatedItems,#viewhistoryBox) a[href*="/items/171006352"] .jtea-catalogue-name{text-wrap:balance!important}
html.jtea-lesson-v31 #item-body .jl-header{margin:0 0 8px!important}
html.jtea-lesson-v31 #item-body .jl-header .jtea-product-catch-en{font-size:13px!important;line-height:1.5!important}
html.jtea-lesson-v31 #item-body .jl-header .jtea-product-name{font-family:"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;font-size:clamp(21px,2.15vw,30px)!important;font-weight:600!important;letter-spacing:.025em!important;line-height:1.4!important;text-wrap:balance!important}
html.jtea-lesson-v31 #item-body .jl-header .jtea-product-kana{font:400 15px/1.55 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;letter-spacing:.06em!important;margin:3px 0 12px!important;color:#51483f!important}
html.jtea-lesson-v31 #item-body #itemAttention.jtea-purchase-info{margin:12px 0!important}
html.jtea-lesson-v31 #itemAttention .preOrder__label{display:inline-flex!important;align-items:center!important;gap:6px!important;font-family:Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;font-size:12px!important;font-weight:400!important;letter-spacing:.04em!important;color:#806631!important;border:1px solid #b9a477!important;background:#f9f7f3!important;border-radius:2px!important;padding:5px 9px!important}
html.jtea-lesson-v31 #itemAttention .preOrder__label .jt-lesson-badge-en{font:400 11px/1.4 Vollkorn,serif!important;color:#806631!important}
html.jtea-lesson-v31 #itemAttention .preOrder__data{font-variant-numeric:lining-nums tabular-nums!important}
html.jtea-lesson-v31 #item_detail .jtea-product-jp{margin:0 0 10px!important}
html.jtea-lesson-v31 #item_detail .jtea-section-title.jd-section-bilingual{display:block!important;box-sizing:border-box!important;font:500 12px/1.45 Vollkorn,serif!important;letter-spacing:.13em!important;text-align:center!important;color:#806631!important;border-left:0!important;margin:0 0 18px!important;padding:0!important}
html.jtea-lesson-v31 #item_detail .jtea-section-title .jd-section-jp{display:block!important;font:600 21px/1.45 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;color:#302923!important;letter-spacing:.035em!important;margin:3px 0 0!important}
html.jtea-lesson-v31 #item_detail .jt-lesson-contents{margin:0 0 14px!important}
html.jtea-lesson-v31 #item_detail .jt-lesson-contents .jd-info-row{grid-template-columns:minmax(100px,30%) minmax(0,1fr)!important}
html.jtea-lesson-v31 #item_detail .jt-lesson-contents .jd-info-value{overflow-wrap:normal!important}
html.jtea-lesson-v31 #item_detail .jl-booking-link{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-height:58px!important;padding:10px 12px!important;margin:14px auto 18px!important;border:1px solid #b9a477!important;border-radius:2px!important;background:#f9f7f3!important;color:#302923!important;text-decoration:none!important;text-align:center!important;font-family:Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important}
html.jtea-lesson-v31 #item_detail .jl-booking-link .jd-button-en{color:#806631!important;font-size:12px!important;letter-spacing:.07em!important;font-weight:400!important;line-height:1.3!important}
html.jtea-lesson-v31 #item_detail .jl-booking-link .jd-button-jp{color:#302923!important;font-size:15px!important;font-weight:400!important;line-height:1.5!important}
html.jtea-lesson-v31 #item_detail .jl-booking-link:hover{background:#efe7d7!important;text-decoration:none!important}
html.jtea-lesson-v31 #item_detail .jl-booking-link:focus-visible{outline:2px solid #806631!important;outline-offset:3px!important}
@media(max-width:480px){
 html body :is(#itemthumbs,#relatedItems,#viewhistoryBox) a[href*="/items/171006352"] span.preOrder.jt-lesson-badge{gap:4px!important;padding:4px 6px!important}
 html body span.preOrder.jt-lesson-badge .jt-lesson-badge-en{font-size:10px!important}
 html body span.preOrder.jt-lesson-badge .jt-lesson-badge-ja{font-size:11px!important}
 html.jtea-lesson-v31 #item-body .jl-header .jtea-product-name{font-size:clamp(21px,5.8vw,25px)!important}
 html.jtea-lesson-v31 #item-body .jl-header .jtea-product-kana{font-size:14px!important}
 html.jtea-lesson-v31 #item-detail .jtea-section-title .jd-section-jp,html.jtea-lesson-v31 #item_detail .jtea-section-title .jd-section-jp{font-size:19px!important}
 html.jtea-lesson-v31 #item_detail .jt-lesson-contents .jd-info-row{grid-template-columns:minmax(78px,29%) minmax(0,1fr)!important}
}
@media(max-width:350px){html body :is(#itemthumbs,#relatedItems,#viewhistoryBox) a[href*="/items/171006352"] span.preOrder.jt-lesson-badge{flex-direction:column!important;gap:1px!important;padding:4px 8px!important}}
`;
 function styles(){let s=$('#jt-lesson-v31-style');if(!s){s=node('style','',css);s.id='jt-lesson-v31-style';document.head.append(s)}}
 function badge(){
  for(const a of all('a[href*="/items/171006352"]')){
   let u;try{u=new URL(a.href,location.href)}catch{continue}if(!lessonURL.test(jtNativePath(u.pathname)))continue;
   const title=$('.jtea-catalogue-title',a);if(title&&!$('.jtea-catalogue-en',title)&&title.textContent.includes('初回レッスン'))title.append(node('span','jtea-catalogue-en','First Lesson with Tea Passport','en'));
   const b=$('span.preOrder',a);if(!b||b.classList.contains('jt-lesson-badge')||b.children.length||b.textContent.trim()!=='予約商品')continue;
   b.classList.add('jt-lesson-badge');b.replaceChildren(node('span','jt-lesson-badge-en','PRE-ORDER','en'),node('span','jt-lesson-badge-ja','予約商品','ja'));
  }
 }
 function formatLesson(){
  if(!lessonURL.test(jtNativePath(location.pathname)))return;
  const root=document.documentElement,body=$('#item-body'),detail=$('#item_detail'),header=$('.jl-header',body||document),content=$('.jl-content',detail||document),form=$('#purchase_form',body||document),attention=$('#itemAttention',body||document);
  if(!body||!detail||!header||!content||!form||!attention||!root.classList.contains('jtea-lesson-v1'))return;
  // Physically move only non-form native nodes, the same as the standard product.js.
  if(!attention.closest('form')&&!detail.closest('form')&&!detail.contains(attention)&&detail.previousElementSibling!==attention)detail.before(attention);
  attention.classList.add('jtea-purchase-info');
  const pay=$('p.bnplBanner',body);if(pay&&!pay.closest('form')&&!detail.closest('form')&&pay.parentElement!==detail){pay.classList.add('jtea-payid-bottom');detail.append(pay)}
  if(root.classList.contains('jtea-lesson-v31'))return;
  const h1=$('h1.itemTitle',header),name=$('.jtea-product-name',h1||document),subtitle=$('.jtea-product-kana',h1||document),parts=[...content.children],booking=$('a.jl-booking-link[href="https://booking.jtea.jp/base-lesson/"]',content);
  const headings=parts.filter(e=>e.classList.contains('jl-title'));
  if(!h1||!name||!subtitle||!booking||booking.getAttribute('href')!=='https://booking.jtea.jp/base-lesson/'||headings.length!==3)return;
  const lead=[];let starts=false;for(const p of parts){if(p.classList.contains('jtea-section-divider')){starts=true;break}lead.push(p)}
  if(!starts||lead.length!==2)return;
  const bullets=parts.filter(e=>e.classList.contains('jl-bullet'));if(bullets.length!==3)return;
  // Match the exact previously approved native text before applying a semantic layout.
  const labels=[['レッスン','Lesson','初回ティーレッスン1回（約120分）／1名様','One introductory tea lesson (approx. 120 minutes) / per person'],['パスポート','Tea Passport','TEA PASSPORT 1冊（受講当日にお渡し）','One Tea Passport, presented at the lesson'],['お土産','Tea Gift','お土産のお茶（受講後に発送）','A gift of tea, shipped after the lesson']];
  if(bullets.some((b,i)=>b.textContent.trim().replace(/^・/,'')!==labels[i][2]))return;
  // Upgrade the same H1 and shared product title hierarchy; no duplicated product heading.
  subtitle.textContent='World Tea Journey';subtitle.lang='en';name.lang='ja';header.classList.remove('jtea-product-other');
  header.append(node('div','jtea-product-feature','初回レッスン（TEA PASSPORT付き）','ja'),node('div','jtea-product-feature-en','First Lesson with Tea Passport','en'));
  const catchJ=$('.jtea-product-catch',header),catchE=$('.jtea-product-catch-en',header);if(catchJ)catchJ.lang='ja';if(catchE)catchE.lang='en';
  const preview=node('div','jtea-preview');preview.append(node('div','jtea-section-divider jtea-purchase-divider'),...lead,node('div','jtea-product-en','Discover the foundations of tea and the art of brewing at JAZZ & TEA PRIVATE SALON in Kurashiki, Okayama. Your first lesson includes a Tea Passport, the beginning of a journey through the tea cultures of the world. In later lessons, record the teas, countries and regions you explore.','en'),node('div','jtea-section-divider'));
  const sections=node('div','jtea-sections');let skipFirstDivider=true;
  const table=node('div','jd-info-table jd-info-inspiration jt-lesson-contents');
  for(let i=0;i<labels.length;i++){const [ja,en,value,valEn]=labels[i];const row=node('div','jd-info-row'),label=node('span','jtea-subheading');label.append(node('span','jd-info-added-jp',ja,'ja'),node('span','jd-info-original-en',en,'en'));const val=node('div','jd-info-value',value,'ja');val.append(node('span','jtea-full-en',valEn,'en'));row.append(label,val);table.append(row)}
  const translations={
   '完全予約制／倉敷のプライベートサロンにて開催。':'By appointment only at our private salon in Kurashiki.',
   '※本商品は初回受講の方が対象です。':'For first-time participants only.',
   'ご購入後は、下記の専用予約ページからご希望の日時を選択し、お申し込みください。':'After purchase, choose your preferred date and time on the dedicated reservation page below.',
   '希望日時を選択し、仮予約後にオンラインショップでご購入ください。仮予約の有効期限は60分です。':'Choose a date and time and hold it for 60 minutes before purchasing.',
   'ご購入後、専用フォームから注文情報をご登録ください。サロンでの確認後、ご予約が確定します。':'Register your order after purchase. The salon confirms your booking after verification.',
   '仮予約のある方は期限内に購入・注文情報の登録を完了してください。期限切れは自動解除されます。仮予約のない購入済みの方も、専用フォームから日時を選択できます。':'Complete your purchase and register your order before the hold expires. Expired holds are released automatically. Purchasers without a hold may still choose a date using the dedicated form.',
   'ご注文日から30日以内にご受講ください。':'Please attend within 30 days of ordering.',
   '1名様につき1点をご注文ください。同じご注文で複数名様（最大4名）をご購入の場合は、全員で同じ日時にご受講いただきます。':'Order one lesson per person. Up to four participants on the same order attend together at the same date and time.',
   'ご注文番号を確認後、受講日時を確定いたします。ご注文日から30日以内にご受講ください。':'We confirm your lesson date and time after checking your order number. Please attend within 30 days of ordering.',
   'オンラインショップからお申し込みいただいた方には、受講後7日以内に、お土産のお茶をクリックポスト（追跡番号付き）で発送いたします。国内送料は商品代金に含まれています。':'For online shop orders, your tea gift is shipped within seven days after the lesson by Click Post with tracking. Domestic shipping is included in the product price.',
   '※予約販売商品のため、PayPay、Amazon Pay、PayPalはご利用いただけません。決済方法によっては、お土産のお茶の発送時に決済が確定します。':'As this is a pre-order item, PayPay, Amazon Pay and PayPal are unavailable. Depending on the payment method, payment may be finalized when the tea gift is shipped.'
  };
  let tableAdded=false;
  for(const p of parts.slice(lead.length)){
   if(p.classList.contains('jtea-section-divider')){if(skipFirstDivider){skipFirstDivider=false;continue}sections.append(p);continue}
   if(p.classList.contains('jl-title')){const j=$('.jl-title-ja',p),en=[...p.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();const h=node('h2','jtea-section-title jd-section-bilingual',en,'en');h.append(node('span','jd-section-jp',j.textContent,'ja'));sections.append(h);continue}
   if(p.classList.contains('jl-bullet')){if(!tableAdded){sections.append(table);tableAdded=true}continue}
   sections.append(p);const tr=translations[p.textContent.trim()];if(tr)sections.append(node('div','jtea-product-en',tr,'en'));
  }
  booking.replaceChildren(node('span','jd-button-en','REGISTER ORDER AFTER PURCHASE','en'),node('span','jd-button-jp','購入済み専用フォームへ','ja'));
  // Continue to expose the original booking URL to screen readers.
  booking.setAttribute('aria-label','購入済み専用フォームへ / Register Order After Purchase');
  content.classList.remove('jtea-other-content');content.replaceChildren(preview,sections);
  const pre=$('.preOrder__label',attention);if(pre&&!$('.jt-lesson-badge-en',pre)&&/^(予約商品|Pre-Order Item|Pre-Order)$/i.test(pre.textContent.trim())){pre.replaceChildren(node('span','jt-lesson-badge-ja','予約商品','ja'),node('span','jt-lesson-badge-en','PRE-ORDER','en'))}
  root.classList.add('jtea-lesson-v31');
 }
 function run(){styles();badge();formatLesson()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 window.addEventListener('load',run,{once:true});
 setTimeout(run,350);setTimeout(run,1000);setTimeout(run,2300);
 // New cards from BASE pagination only; do not observe or replace the product form.
 if(window.MutationObserver){const grid=$('#itemthumbs');if(grid){let p;new MutationObserver(()=>{clearTimeout(p);p=setTimeout(badge,80)}).observe(grid,{childList:true,subtree:true})}}
})();

;(()=>{const st=document.createElement('style');st.id='jt-v38-functional-style';st.dataset.revision='40';st.textContent=`
.jt-v33-active-filters{display:block;font-size:.9em;margin-top:5px;color:inherit}
.jt-v33-compare-cta[hidden]{display:none!important}
.jt-v33-status-link{display:block;color:inherit!important;text-decoration:underline!important;padding:6px;min-height:32px;text-align:center}
.jt-v33-candidate{display:flex!important;flex-direction:row!important;gap:12px;align-items:center;text-decoration:none!important;padding:10px!important;text-align:center!important}
.jt-v33-candidate-photo{width:88px;height:66px;object-fit:contain;flex:none}
.jt-v33-candidate-copy{display:grid;flex:1;gap:4px;min-width:0;overflow-wrap:anywhere}
.jt-v33-candidate-copy strong{font-size:inherit;font-weight:500}
.jt-v33-candidate-copy small{font-size:.85em;color:inherit}

/* v40: visual change restricted to search candidate cards; mobile retains all v39 dimensions. */
section.noItems.jt-v9-search .jt-search-suggestions .jt-v40-candidate-desktop{display:none!important}
@media(min-width:768px){
 html.jt-polish-search body #pagetopAnchor section.noItems.jt-v9-search .jt-search-suggestions:has(>a.jt-v33-candidate){display:grid!important;grid-template-columns:minmax(0,1fr);gap:14px 24px;align-items:start}
 html.jt-polish-search body #pagetopAnchor section.noItems.jt-v9-search .jt-search-suggestions:has(>a.jt-v33-candidate)>:not(a.jt-v33-candidate){grid-column:1/-1}
 section.noItems.jt-v9-search .jt-search-suggestions>a.jt-v33-candidate{box-sizing:border-box;width:100%;max-width:520px;justify-content:flex-start!important;align-items:center;gap:16px;padding:10px 0!important;text-align:left!important}
 section.noItems.jt-v9-search .jt-v33-candidate-photo{width:120px;height:90px;object-fit:contain;flex:none}
 section.noItems.jt-v9-search .jt-v33-candidate-copy{display:none!important}
 section.noItems.jt-v9-search .jt-search-suggestions .jt-v40-candidate-desktop{display:block!important;flex:1 1 auto;min-width:0;text-align:left;overflow-wrap:anywhere}
 section.noItems.jt-v9-search .jt-v40-candidate-desktop>span,section.noItems.jt-v9-search .jt-v40-candidate-desktop>small{display:block;text-align:left}
 section.noItems.jt-v9-search .jt-v40-candidate-name{font:400 20px/1.24 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN",serif!important;letter-spacing:.015em;color:#302923}
 section.noItems.jt-v9-search .jt-v40-candidate-kana{font:400 12px/1.45 "Noto Serif JP","Hiragino Mincho ProN",serif!important;color:#6b6155;margin-top:2px}
 section.noItems.jt-v9-search .jt-v40-candidate-ja{font:500 13px/1.55 "Noto Serif JP","Hiragino Mincho ProN",serif!important;color:#302923;margin-top:8px}
 section.noItems.jt-v9-search .jt-v40-candidate-en{font:italic 400 12.5px/1.42 Vollkorn,Georgia,serif!important;color:#806a35;margin-top:2px}
 section.noItems.jt-v9-search .jt-v40-candidate-link{font:400 12px/1.4 Vollkorn,"Noto Serif JP","Hiragino Mincho ProN",serif!important;color:#806a35;margin-top:7px}
}
@media(min-width:1200px){
 html.jt-polish-search body #pagetopAnchor section.noItems.jt-v9-search .jt-search-suggestions:has(>a.jt-v33-candidate){grid-template-columns:repeat(2,minmax(0,1fr))}
}
`;document.head.append(st)})();
/* v33 -- P0: read the current BASE form; never alter posted values, option set,
   price data, shipping, stock or checkout. Fail closed for ambiguous prices. */
(() => {
 'use strict';
 if(!/^\/items\/\d+\/?$/.test(jtNativePath(location.pathname)))return;
 const q=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)];
 const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
 const en=(s)=>{const x=node('small','jt-v33-en',s);x.lang='en';return x};
 const active=e=>!e.disabled&&!e.hidden&&!e.closest('[hidden],[aria-hidden=true]')&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e.closest('.purchaseElement,.itemOptionElement')||e).display!=='none';
 const yen=s=>{const x=(s||'').normalize('NFKC');if(/[-−–]\s*¥|¥\s*[-−–]|¥\s*[\d,]+\.\d|(?:USD|EUR|HKD|CNY|TWD|INR|SGD|THB)/i.test(x))return null;const a=x.match(/¥\s*([\d,]+)/g);if(!a||a.length!==1)return null;const digits=a[0].replace(/^¥\s*/,'');if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(digits))return null;const n=Number(digits.replaceAll(',',''));return Number.isSafeInteger(n)&&n>=0?n:null};
 const fmt=n=>'¥'+n.toLocaleString('ja-JP');
 const selectedText=e=>e?.selectedOptions?.[0]?.textContent?.trim()||'';
 const lesson=/^\/items\/171006352\/?$/.test(jtNativePath(location.pathname));
 const attached=new WeakSet();
 function summary(form){
  const size=all('select.itemOption__select',form).filter(active).find(e=>/大容量タイプ/.test(q('label[for="'+CSS.escape(e.id)+'"]',form)?.textContent||''));
  if(!size||lesson){const old=q('.jt-v33-subtotal',form);if(old)old.hidden=true;return}
  let box=q('.jt-v33-subtotal',form);
  if(!box){box=node('div','jt-v33-subtotal');box.setAttribute('role','status');box.setAttribute('aria-live','polite');const purchase=q('.purchaseButton',form);if(!purchase)return;purchase.before(box)}
  const priceNode=q('#price p',form.closest('#spFloatPurchaseAncr')||document)||q('#price',form.closest('#spFloatPurchaseAncr')||document);
  const base=yen(priceNode?.textContent);
  const amount=all('select[name="amount"]',form).find(active),qty=Number(amount?.value);
  const type=all('select#valiationSelect',form).find(active),typeText=selectedText(type);
  const options=all('select.itemOption__select',form).filter(active);
  // Unrecognized active option widgets, non-JPY amounts, sale price alternatives, or missing values: do not calculate.
  const otherWidgets=all('input[name^="options["]:not([type=hidden]),textarea[name^="options["]',form).filter(active);
  const additions=options.map(o=>!o.value?0:yen(selectedText(o)));
  const currency=q('select[name="data[UserCurrency][currency_code]"]')?.value||q('meta[property="product:price:currency"]')?.content||'JPY';
  const can=currency==='JPY'&&base!==null&&Number.isSafeInteger(qty)&&qty>0&&options.every((o,i)=>additions[i]!==null)&&!otherWidgets.length&&form.getAttribute('data-disabled')!=='true'&&q('.purchaseButton__btn--addToCart',form)&&active(q('.purchaseButton__btn--addToCart',form));
  if(!can){box.hidden=true;return}
  const add=additions.reduce((a,b)=>a+b,0),total=(base+add)*qty;
  if(!Number.isSafeInteger(total)){box.hidden=true;return}
  // Derive the selected content from the actual labels, not a hard-coded product price.
  let label=typeText;
  if(size.value){
   const option=selectedText(size).normalize('NFKC');
   const leaf=option.match(/茶葉(?:なら)?\s*\d+\s*g\s*[→⇒]\s*(\d+\s*g)/i);
   const bag=option.match(/ティーバッグ\s*\d+\s*個(?:入り|入)?\s*[→⇒]\s*(\d+\s*個)/);
   if(/茶葉/.test(typeText)&&leaf)label='茶葉 '+leaf[1].replace(/\s/g,'');
   else if(/ティーバッグ/.test(typeText)&&bag)label='ティーバッグ '+bag[1]+'入';
   else label=typeText+'／大容量タイプ';
  }
  const line=node('div','jt-v33-selected',(label||'選択中の商品')+' × '+qty+'点');
  const cost=node('div','jt-v33-cost',(add?'（'+fmt(base)+' ＋ '+fmt(add)+'）':fmt(base))+' × '+qty);
  const heading=node('div','jt-v33-subtotal-label','選択中の商品小計');heading.append(en('Selected item subtotal'));
  const p=node('strong','jt-v33-subtotal-value',fmt(total));const note=node('small','jt-v33-subtotal-note','税込・送料別（カートで最終金額をご確認ください）');
  box.replaceChildren(line,cost,heading,p,note,en('Tax included · Shipping calculated at checkout'));box.hidden=false;
 }
 function lessonNote(form){
  if(!lesson||q('.jt-v33-lesson-note',form))return;
  const purchase=q('.purchaseButton',form);if(!purchase)return;
  const box=node('div','jt-v33-lesson-note');
  const a=node('a','jt-v33-lesson-link','空き状況の確認・仮予約');a.href='https://booking.jtea.jp/availability/';a.append(en('Check Availability & Hold'));
  const b=node('a','jt-v33-lesson-link','購入済み専用フォームへ');b.href='https://booking.jtea.jp/base-lesson/';b.append(en('Register Order After Purchase'));
  // v50: keep all purchase conditions, present the booking flow in three short steps.
  const heading=node('p','jt-v50-flow-heading','ご予約の流れ');heading.append(en('How to Book'));
  const list=node('ol','jt-v50-flow');list.setAttribute('role','list');
  const step=(n,ja,english,copy,translation,link)=>{
   const item=node('li','jt-v50-step');
   const title=node('p','jt-v50-step-title');title.append(node('span','jt-v50-step-num',String(n)+'.'),node('span','jt-v50-step-name',ja));
   const txt=node('p','jt-v50-step-copy',copy);txt.lang='ja';
   item.append(title,en(english),txt,en(translation));
   if(link)item.append(link);
   return item;
  };
  list.append(
   step(1,'希望日時を仮予約','Hold your preferred date','希望日時・人数を選択します。仮予約は60分間有効です。','Select a date and the number of guests. The hold lasts 60 minutes.',a),
   step(2,'人数分を購入','Purchase your lesson','1名様につき1点、最大4名様まで。同一注文の方は全員同じ日時でご受講ください。','One item per person, up to four guests attending together.'),
   step(3,'注文情報を登録','Register your order','購入後、専用フォームに注文情報をご登録ください。サロンでの確認後に予約が確定します。','Register your order after purchase. Your booking is confirmed after salon verification.',b)
  );
  const guide=node('div','jt-v50-guide');
  const info=(ja,english)=>{const row=node('div','jt-v50-guide-row');row.append(node('p','',ja),en(english));return row;};
  guide.append(
   info('仮予約から60分以内に購入・注文情報登録を完了してください。期限切れは自動解除されます。','Complete purchase and order registration within 60 minutes. Expired holds are released automatically.'),
   info('仮予約のない購入済みの方も、専用フォームから日時を選択できます。別の日程をご希望の場合は、日程ごとにご注文ください。','Already purchased without a hold? Choose a date in the dedicated form. Place separate orders for separate dates.'),
   info('日程変更後も注文日から30日以内にご受講ください。別途のお振込みは不要です。','Attend within 30 days of ordering, including rescheduled dates. No additional bank transfer is required.'),
   info('講座は倉敷で開催。お土産のお茶は受講後7日以内に発送します（国内送料込）。配送・決済条件は購入画面をご確認ください。','The lesson takes place in Kurashiki. Your tea gift ships within seven days after attendance; domestic shipping is included. Check delivery and payment terms at checkout.')
  );
  box.classList.add('jt-v50-lesson-note');box.append(heading,list,guide);
  purchase.before(box);
 }
 function prepare(){
  for(const form of all('form#purchase_form')){
   if(!attached.has(form)){attached.add(form);form.addEventListener('change',()=>{requestAnimationFrame(()=>summary(form))});form.addEventListener('input',()=>{requestAnimationFrame(()=>summary(form))});
    const target=q('#itemSelect',form);if(target&&window.MutationObserver){let timer;new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>summary(form),50)}).observe(target,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','style','selected']})}}
   if(lesson)lessonNote(form);else summary(form)
  }
 }
 // Keep existing theme layout/style; these are new small blocks only.
 if(window.MutationObserver){const observePrice=()=>{const price=q('#price');if(price&&!price.dataset.jtV36Observed){price.dataset.jtV36Observed='1';let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(prepare,70)}).observe(price,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style']})}};document.addEventListener('DOMContentLoaded',observePrice,{once:true});window.addEventListener('load',observePrice,{once:true});observePrice();document.addEventListener('change',e=>{if(e.target.matches?.('select[name="data[UserCurrency][currency_code]"]'))prepare()})}
 const style=node('style');style.id='jt-v33-purchase-style';style.textContent=`
 .jt-v33-subtotal[hidden]{display:none!important}
 .jt-v33-subtotal,.jt-v33-lesson-note{box-sizing:border-box;max-width:100%;margin:15px auto!important;padding:14px 12px;border-block:1px solid #b9a477;background:#f9f7f3;color:#302923;text-align:center;font-family:inherit;line-height:1.55}
 .jt-v33-selected,.jt-v33-cost{font-size:13px;overflow-wrap:anywhere}
 .jt-v33-cost{font-variant-numeric:tabular-nums;color:#665b4b;margin:2px 0 10px}
 .jt-v33-subtotal-label{font-size:14px}
 .jt-v33-subtotal-value{display:block;color:#302923;font-size:clamp(22px,3vw,28px);font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap}
 .jt-v33-subtotal-note,.jt-v33-en{display:block;font-size:11.5px;color:#6a583b;line-height:1.5}
 .jt-v33-lesson-note p{margin:11px 0 2px;font-size:14px;text-align:center;line-height:1.65}
 .jt-v33-lesson-note .jt-v33-lesson-emphasis{font-size:15px;font-weight:600}
 .jt-v33-lesson-link{display:block;min-height:44px;margin:10px auto;padding:8px 10px;border:1px solid #b9a477;background:#fff;color:#493b20!important;text-decoration:none!important;text-align:center;font-size:14px}
 .jt-v33-lesson-link:focus-visible{outline:2px solid #806631;outline-offset:3px}
 .jt-v33-lesson-link:hover{background:#efe7d7}
 `;document.head.append(style);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepare,{once:true});else prepare();
 window.addEventListener('pageshow',prepare);window.addEventListener('load',prepare,{once:true});setTimeout(prepare,700);setTimeout(prepare,1800);
})();

/* v36: first-lesson item ONLY; presentation correction, not a shipping/payment override. */
(()=>{
 'use strict';
 if(!/^\/items\/171006352\/?$/.test(jtNativePath(location.pathname)))return;
 const q=(s,p=document)=>p.querySelector(s),root=document.documentElement;
 root.classList.add('jtea-lesson-v36');
 const css=document.createElement('style');css.id='jt-v36-lesson-delivery';
 css.textContent=`html.jtea-lesson-v36 #itemAttention p.attention:has(#postageOpenInternational),
 html.jtea-lesson-v36 #postageInfo #x_shippingTabChangeInternational,
 html.jtea-lesson-v36 #postageInfo #x_shippingAreaInternational{display:none!important}
 html.jtea-lesson-v36 #postageInfo .shippingInfo__tabChild:has(#x_shippingTabChangeInternational){display:none!important}
 html.jtea-lesson-v36 #postageInfo .shippingInfo__tabChild:has(#x_shippingTabChangeDomestic){flex:1 1 100%!important}
 html.jtea-lesson-v36 #utilities :is(li.amznpay,li.paypal){display:none!important}
 html.jtea-lesson-v36 .jt-v33-lesson-note,html.jtea-lesson-v36 .jt-v33-lesson-note :is(p,a,small){font-family:Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important}
 .jt-v36-lesson-info{text-align:center;line-height:1.55;font-family:Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif;margin:8px auto;font-size:inherit}
 .jt-v36-lesson-info small{display:block;font-size:.85em;color:inherit}
 `;document.head.append(css);
 function note(id,ja,en){const el=document.createElement(id==='jt-v36-domestic-info'?'span':'p');el.id=id;el.className='jt-v36-lesson-info';el.textContent=ja;const x=document.createElement('small');x.lang='en';x.textContent=en;el.append(x);return el}
 function refresh(){
  const link=q('#itemAttention #postageOpen'),row=link?.closest('p.attention');
  if(row&&!q('#jt-v36-domestic-info',row)){const n=note('jt-v36-domestic-info','国内配送：商品代金に送料を含みます。本商品は海外配送対象外です。','Domestic shipping included; no overseas shipping for this lesson.');n.classList.remove('jt-v36-lesson-info');n.style.display='inline';row.replaceChildren(n,document.createTextNode(' '),link)}
  const domestic=q('#x_shippingAreaDomestic');
  if(domestic&&!q('#jt-v36-delivery-modal-note',domestic))domestic.prepend(note('jt-v36-delivery-modal-note','初回レッスンは1点11,000円（税込）のため国内送料無料です。下記はBASEの通常配送条件です。海外配送は対象外です。','At ¥11,000 per lesson, domestic shipping is free. Standard BASE shipping terms follow. Not available for overseas delivery.'));
  const foreign=q('#itemAttention #postageOpenInternational')?.closest('p.attention');if(foreign)foreign.hidden=true;
  const intlTab=q('#x_shippingTabChangeInternational')?.closest('li');if(intlTab)intlTab.hidden=true;
  const intlArea=q('#x_shippingAreaInternational');if(intlArea)intlArea.hidden=true;
  const util=q('#utilities')||q('.utilities');if(util){const shipping=[...util.querySelectorAll('h3')].find(x=>/送料・配送について|Shipping & Delivery/i.test(x.textContent));const banner=shipping?.nextElementSibling;const text=banner?.querySelector('.deliveryicon p');if(text&&!text.dataset.jtV36Lesson){text.dataset.jtV36Lesson='1';text.replaceChildren(document.createTextNode('お土産のお茶は受講後7日以内にクリックポスト（追跡番号付き）で発送いたします。国内送料は商品代金に含まれています。本商品は海外配送対象外です。'),document.createElement('br'));const en=document.createElement('small');en.lang='en';en.textContent='The tea gift ships within seven days after attendance by tracked Click Post. Domestic shipping included; no overseas shipping.';text.append(en)}}
  if(util&&!q('#jt-v36-payment-note',util)){const h=[...util.querySelectorAll('h3')].find(x=>/お支払い方法|Payment Methods/i.test(x.textContent));if(h){h.after(note('jt-v36-payment-note','初回レッスンは予約商品です。PayPay・Amazon Pay・PayPalはご利用いただけません。選択できる決済方法は購入画面をご確認ください。','Pre-order item. PayPay, Amazon Pay and PayPal are unavailable. See checkout for eligible payment methods.'))}}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else refresh();
 window.addEventListener('load',refresh,{once:true});window.addEventListener('pageshow',refresh);
 if(window.MutationObserver){let timer;const start=()=>new MutationObserver(rs=>{if(!rs.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('#itemAttention,#postageInfo,#utilities')||n.querySelector?.('#itemAttention,#postageInfo,#utilities')))))return;clearTimeout(timer);timer=setTimeout(refresh,80)}).observe(document.body,{childList:true,subtree:true});document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start,{once:true}):start()}
})();

})();

;
/* JAZZ & TEA v52 — price typography. Keep the symbol and all digits in a
   single LTR layout run. Explicit flex order prevents mobile Safari from
   interleaving a separately styled currency glyph into the number. */
;(()=>{
  'use strict';
  const marker='jtea-yen-symbol',groupClass='jtea-yen-amount';
  const skip='script,style,noscript,template,select,option,optgroup,input,textarea,pre,code,[contenteditable],svg,math,[data-jtea-no-yen],.'+marker+',.'+groupClass;
  const pattern=/([¥￥])([ \t\u00a0]*)([0-9０-９][0-9０-９,，]*(?:[.．][0-9０-９]+)?)/g;
  const ns='http://www.w3.org/1999/xhtml';
  const styles=(e,properties)=>{for(const [key,value] of Object.entries(properties))e.style.setProperty(key,value,'important');};
  const canDecorate=node=>node.parentElement&&node.parentElement.namespaceURI===ns&&!node.parentElement.closest(skip)&&/[¥￥]/.test(node.data);
  function decorate(node){
    if(!canDecorate(node))return;
    const value=node.data,matches=[...value.matchAll(pattern)];
    if(!matches.length)return;
    const fragment=document.createDocumentFragment();
    let offset=0;
    for(const match of matches){
      const at=match.index;
      if(at>offset)fragment.append(document.createTextNode(value.slice(offset,at)));
      const group=document.createElement('span');
      group.className=groupClass;
      group.dir='ltr';
      styles(group,{'display':'inline-flex','flex-direction':'row','flex-wrap':'nowrap','align-items':'baseline','justify-content':'flex-start','gap':'0','direction':'ltr','unicode-bidi':'isolate','white-space':'nowrap','font':'inherit','color':'inherit','vertical-align':'baseline','line-height':'inherit','padding':'0','margin':'0','border':'0','background':'none','float':'none','position':'static','transform':'none','text-align':'left'});
      const symbol=document.createElement('span');
      symbol.className=marker;
      symbol.textContent=match[1];
      styles(symbol,{'display':'block','flex':'0 0 auto','order':'0','font-size':'65%','font-weight':'300','font-family':'inherit','color':'inherit','vertical-align':'baseline','line-height':'1','padding':'0','margin':'0','border':'0','background':'none','float':'none','position':'static','transform':'none','direction':'ltr','unicode-bidi':'isolate'});
      const digits=document.createElement('span');
      digits.className='jtea-yen-digits';
      digits.textContent=match[2]+match[3];
      styles(digits,{'display':'block','flex':'0 0 auto','order':'1','font':'inherit','line-height':'inherit','color':'inherit','white-space':'pre','padding':'0','margin':'0','border':'0','background':'none','float':'none','position':'static','transform':'none','direction':'ltr','unicode-bidi':'isolate'});
      group.append(symbol,digits);
      fragment.append(group);
      offset=at+match[0].length;
    }
    if(offset<value.length)fragment.append(document.createTextNode(value.slice(offset)));
    // Preserve the original anonymous text item in a flex or grid container.
    if(/(?:flex|grid)/.test(getComputedStyle(node.parentElement).display)&&!(matches.length===1&&matches[0][0]===value)){
      const wrapper=document.createElement('span');
      styles(wrapper,{'font':'inherit','color':'inherit','display':'inline','line-height':'inherit'});
      wrapper.append(fragment);
      node.replaceWith(wrapper);
    }else node.replaceWith(fragment);
  }
  function scan(root){
    if(root.nodeType===Node.TEXT_NODE){decorate(root);return;}
    if(root.nodeType!==Node.ELEMENT_NODE||root.namespaceURI!==ns||root.closest(skip))return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];
    for(let n=walker.nextNode();n;n=walker.nextNode())if(canDecorate(n))list.push(n);
    list.forEach(decorate);
  }
  function start(){
    if(!document.body||document.documentElement.dataset.jteaYenV1)return;
    document.documentElement.dataset.jteaYenV1='2';
    scan(document.body);
    if(typeof MutationObserver==='function'){
      new MutationObserver(records=>{
        const changed=new Set();
        for(const record of records){
          if(record.type==='characterData')changed.add(record.target);
          else for(const node of record.addedNodes)changed.add(node);
        }
        for(const node of changed)if(node.isConnected)scan(node);
      }).observe(document.body,{subtree:true,childList:true,characterData:true});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();


/* v50 — first lesson only. Improve typography and information hierarchy.
   Existing amount, forms, routes, product data, dates and purchasing logic are unchanged. */
;(()=>{
 'use strict';
 const preview=location.hostname==='admin.thebase.com'?(location.pathname.match(/^\/shop_preview\/[^/]+(?=\/|$)/)||[])[0]||'':'';
 const path=preview?location.pathname.slice(preview.length):location.pathname;
 if(!/^\/items\/171006352\/?$/.test(path))return;
 const root=document.documentElement;root.classList.add('jtea-lesson-v50');
 const style=document.createElement('style');style.id='jt-lesson-v50-style';
 style.textContent=`
html.jtea-lesson-v50 body .jt-v50-lesson-note,
html.jtea-lesson-v50 body .jt-v50-lesson-note :is(p,small,a,span),
html.jtea-lesson-v50 body #item-body #item_detail :is(.jl-content,.jtea-product-jp,.jtea-product-en,.jd-info-value,.jtea-full-en),
html.jtea-lesson-v50 body #item-body #itemAttention :is(p,.membershipPoint__amount,.preOrder__data,.preOrder__label,#jt-v36-domestic-info,small),
html.jtea-lesson-v50 body #item-body :is(#price,#amountSelect){
 font-variant-numeric:lining-nums proportional-nums!important;
 font-feature-settings:"lnum" 1,"onum" 0!important;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note{
 text-align:left!important;padding:clamp(14px,2vw,22px)!important;
 background:#f9f7f3!important;container-type:inline-size;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-flow-heading{
 margin:0 0 13px!important;font-size:18px!important;font-weight:600!important;line-height:1.4!important;text-align:left!important;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v33-en{
 font-size:12px!important;line-height:1.52!important;color:#695b47!important;display:block!important;text-align:inherit!important;font-weight:400!important;letter-spacing:0!important;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-flow{
 display:grid!important;grid-template-columns:minmax(0,1fr);gap:0!important;list-style:none!important;padding:0!important;margin:0!important;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-step{
 min-width:0!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;
 margin:0!important;padding:12px 0!important;border-top:1px solid rgba(161,134,82,.35);
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-step-title{
 display:flex!important;gap:.5em!important;align-items:baseline!important;font-weight:600!important;color:#302923!important;
 font-size:16px!important;line-height:1.42!important;margin:0 0 2px!important;text-align:left!important;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-step-num{color:#806631!important;font-size:16px!important;flex:none;}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-step-copy{
 font-size:14px!important;line-height:1.7!important;margin:8px 0 2px!important;text-align:left!important;word-break:normal!important;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v33-lesson-link{
 box-sizing:border-box!important;text-align:center!important;width:100%!important;max-width:100%!important;min-height:46px!important;
 margin:10px 0 0!important;padding:8px 5px!important;font-size:14px!important;line-height:1.4!important;
}
html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v33-lesson-link .jt-v33-en{font-size:11px!important;margin-top:3px!important}
html.jtea-lesson-v50 body .jt-v50-guide{border-top:1px solid rgba(161,134,82,.45);padding-top:10px;}
html.jtea-lesson-v50 body .jt-v50-guide-row{margin:0 0 9px!important}
html.jtea-lesson-v50 body .jt-v50-guide-row:last-child{margin-bottom:0!important}
html.jtea-lesson-v50 body .jt-v50-guide-row p{font-size:13px!important;line-height:1.65!important;text-align:left!important;margin:0 0 2px!important;color:#302923!important;}
html.jtea-lesson-v50 body .jt-v50-guide-row .jt-v33-en{font-size:11.5px!important}
@container (min-width:760px){
 html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-flow{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px!important;border-top:1px solid rgba(161,134,82,.35);}
 html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-step{border-top:0;}
 html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-step:not(:first-child){border-left:1px solid rgba(161,134,82,.35);padding-left:15px!important;}
 html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v33-lesson-link{margin-top:auto!important;}
 html.jtea-lesson-v50 body .jt-v50-lesson-note .jt-v50-step > .jt-v33-en:last-of-type{padding-bottom:9px;}
}
html.jtea-lesson-v50 body #item-body #itemAttention.jtea-purchase-info .preOrder__label{
 display:inline-flex!important;align-items:baseline!important;justify-content:flex-start!important;gap:8px!important;
 border:0!important;outline:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;
 padding:0!important;margin:12px 0 5px!important;color:#806631!important;font-size:14px!important;font-weight:500!important;
 text-indent:0!important;width:auto!important;min-width:0!important;height:auto!important;
}
html.jtea-lesson-v50 body #item-body #itemAttention.jtea-purchase-info .preOrder__label::before,
html.jtea-lesson-v50 body #item-body #itemAttention.jtea-purchase-info .preOrder__label::after{content:none!important;display:none!important;}
html.jtea-lesson-v50 body #item-body #itemAttention.jtea-purchase-info .preOrder__label .jt-lesson-badge-en{font-size:11px!important;font-weight:400!important;letter-spacing:.05em!important}
html.jtea-lesson-v50 body #item-body #itemAttention.jtea-purchase-info .preOrder__data{
 border:0!important;outline:0!important;background:none!important;box-shadow:none!important;border-radius:0!important;
 padding:2px 0!important;margin:0!important;text-align:left!important;font-size:13px!important;line-height:1.6!important;color:#51483f!important;
 font-variant-numeric:lining-nums tabular-nums!important;font-feature-settings:"lnum" 1,"onum" 0,"tnum" 1!important;
}
html.jtea-lesson-v50 body #item-body #itemAttention.jtea-purchase-info :is(p.attention,.membershipPoint__attention){text-align:left!important;line-height:1.7!important;}
html.jtea-lesson-v50 body #item-body #itemAttention #jt-v36-domestic-info{display:block!important;}
html.jtea-lesson-v50 body #item-body #itemAttention #jt-v36-domestic-info small{display:block!important;font-size:.85em!important;line-height:1.5!important;color:#695b47!important;}
`;
 document.head.append(style);
 const label=()=>{
  for(const e of document.querySelectorAll('#itemAttention .preOrder__label')){
   if(e.querySelector('.jt-lesson-badge-en'))continue;
   if(!/^(予約商品|Pre-Order Item|Pre-Order)$/i.test(e.textContent.trim()))continue;
   const ja=document.createElement('span');ja.className='jt-lesson-badge-ja';ja.lang='ja';ja.textContent='予約商品';
   const en=document.createElement('span');en.className='jt-lesson-badge-en';en.lang='en';en.textContent='PRE-ORDER';
   e.replaceChildren(ja,en);
  }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',label,{once:true});else label();
 window.addEventListener('load',label,{once:true});setTimeout(label,700);setTimeout(label,1800);
})();

/* v51 - isolated lining numerals based on Noto Serif, copyright 2015 Google LLC.
 Modified digit-only fonts distributed under SIL Open Font License 1.1.
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
PREAMBLE
 .
 The goals of the Open Font License (OFL) are to stimulate
 worldwide development of collaborative font projects,
 to support the font creation efforts
 of academic and linguistic communities,
 and to provide a free and open framework
 in which fonts may be shared and improved
 in partnership with others.
 .
 The OFL allows the licensed fonts to be used, studied,
 modified and redistributed freely
 as long as they are not sold by themselves.
 The fonts, including any derivative works,
 can be bundled, embedded,
 redistributed and/or sold with any software
 provided that any reserved names are not used
 by derivative works.
 The fonts and derivatives, however,
 cannot be released under any other type of license.
 The requirement for fonts to remain under this license
 does not apply to any document
 created using the fonts or their derivatives.
 .
 DEFINITIONS
 .
 "Font Software" refers to the set of files
 released by the Copyright Holder(s) under this license
 and clearly marked as such.
 This may include source files, build scripts and documentation.
 .
 "Reserved Font Name" refers to any names specified as such
 after the copyright statement(s).
 .
 "Original Version" refers to the collection
 of Font Software components
 as distributed by the Copyright Holder(s).
 .
 "Modified Version" refers to any derivative
 made by adding to, deleting, or substituting --
 in part or in whole --
 any of the components of the Original Version,
 by changing formats
 or by porting the Font Software to a new environment.
 .
 "Author" refers to any designer, engineer, programmer,
 technical writer or other person
 who contributed to the Font Software.
 .
 PERMISSION & CONDITIONS
 .
 Permission is hereby granted, free of charge,
 to any person obtaining a copy of the Font Software,
 to use, study, copy, merge, embed, modify, redistribute,
 and sell modified and unmodified copies of the Font Software,
 subject to the following conditions:
 .
 1) Neither the Font Software nor any of its individual components,
 in Original or Modified Versions,
 may be sold by itself.
 .
 2) Original or Modified Versions of the Font Software
 may be bundled, redistributed and/or sold with any software,
 provided that each copy contains the above copyright notice
 and this license.
 These can be included either as stand-alone text files,
 human-readable headers or in the appropriate
 machine-readable metadata fields within text or binary files
 as long as those fields can be easily viewed by the user.
 .
 3) No Modified Version of the Font Software may use
 the Reserved Font Name(s)
 unless explicit written permission is granted
 by the corresponding Copyright Holder.
 This restriction only applies to the primary font name
 as presented to the users.
 .
 4) The name(s) of the Copyright Holder(s)
 or the Author(s) of the Font Software
 shall not be used to promote,
 endorse or advertise any Modified Version,
 except to acknowledge the contribution(s)
 of the Copyright Holder(s) and the Author(s)
 or with their explicit written permission.
 .
 5) The Font Software,
 modified or unmodified, in part or in whole,
 must be distributed entirely under this license,
 and must not be distributed under any other license.
 The requirement for fonts to remain under this license
 does not apply to any document
 created using the Font Software.
 .
 TERMINATION
 .
 This license becomes null and void
 if any of the above conditions are not met.
 .
 DISCLAIMER
 .
 THE FONT SOFTWARE IS PROVIDED "AS IS",
 WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
 INCLUDING BUT NOT LIMITED TO
 ANY WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
 OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT.
 IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE
 FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 INCLUDING ANY GENERAL, SPECIAL, INDIRECT,
 INCIDENTAL, OR CONSEQUENTIAL DAMAGES,
 WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
 ARISING FROM, OUT OF THE USE OR INABILITY TO USE
 THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.

*/
;(()=>{
 'use strict';
 const prefix=location.hostname==='admin.thebase.com'?(location.pathname.match(/^\/shop_preview\/[^/]+(?=\/|$)/)||[])[0]||'':'';
 if(!/^\/items\/171006352\/?$/.test(prefix?location.pathname.slice(prefix.length):location.pathname))return;
 const style=document.createElement('style');style.id='jt-v51-readable-numerals';
 style.textContent=`@font-face{font-family:"JTEA Readable Numerals";font-style:normal;font-weight:100 500;font-display:swap;unicode-range:U+0030-0039;src:url("data:font/woff;base64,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") format("woff");}
@font-face{font-family:"JTEA Readable Numerals";font-style:normal;font-weight:600 900;font-display:swap;unicode-range:U+0030-0039;src:url("data:font/woff;base64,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") format("woff");}
html.jtea-lesson-v50 body .jt-v50-lesson-note,
html.jtea-lesson-v50 body .jt-v50-lesson-note :is(p,small,a,span),
html.jtea-lesson-v50 body #item_page_wrap #item-body #itemAttention.jtea-purchase-info :is(p,.membershipPoint__amount,.preOrder__data,.preOrder__label,#jt-v36-domestic-info,small),
html.jtea-lesson-v50 body #item_page_wrap #item-body :is(#price,#price p,#price p span,#amountSelect,#amountSelect option),
html.jtea-lesson-v50 body #item_page_wrap #item-body #item_detail :is(.jl-content,.jtea-product-jp,.jtea-product-en,.jd-info-value,.jtea-full-en,.jl-bullet,.jl-body) {
 font-family:"JTEA Readable Numerals",Vollkorn,"Noto Serif JP","Hiragino Mincho ProN","Yu Mincho",serif!important;
 font-variant-numeric:lining-nums tabular-nums!important;
 font-feature-settings:"lnum" 1,"onum" 0,"tnum" 1!important;
}
`;
 document.head.append(style);
})();

/* v56 — initial lesson only; keep BASE's native purchase jump link and form. */
;(()=>{
 'use strict';
 const prefix=location.hostname==='admin.thebase.com'?(location.pathname.match(/^\/shop_preview\/[^/]+(?=\/|$)/)||[])[0]||'':'';
 if(!/^\/items\/171006352\/?$/.test(prefix?location.pathname.slice(prefix.length):location.pathname))return;
 const html=document.documentElement;
 html.classList.add('jt-v56-lesson-float');
 const style=document.createElement('style');
 style.id='jt-v56-lesson-float-style';
 style.textContent=`
 html.jt-v56-lesson-float body .spFloatPurchaseBtn {
   display:none!important;
   position:fixed!important;
   inset:auto auto calc(max(14px,env(safe-area-inset-bottom,0px)) + var(--jt-v56-vv-bottom,0px)) max(14px,env(safe-area-inset-left,0px))!important;
   width:min(244px,calc(100vw - 28px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)))!important;
   height:auto!important; max-width:none!important;
   margin:0!important; padding:0!important; background:transparent!important;
   box-shadow:none!important; transform:none!important; transition:none!important;
   opacity:1!important; visibility:visible!important; z-index:700!important;
   pointer-events:none!important;
 }
 html.jt-v56-lesson-float.jt-v56-float-show body .spFloatPurchaseBtn {display:block!important;}
 html.jt-v56-lesson-float body .spFloatPurchaseBtn > .inner,
 html.jt-v56-lesson-float body .spFloatPurchaseBtn .x_purchaseForm,
 html.jt-v56-lesson-float body .spFloatPurchaseBtn .purchaseButton {
   width:100%!important; height:auto!important; max-width:none!important;
   padding:0!important; margin:0!important; background:transparent!important;
 }
 html.jt-v56-lesson-float body .spFloatPurchaseBtn > .inner{position:relative!important;}
 html.jt-v56-lesson-float body .spFloatPurchaseBtn .jt-v33-lesson-note{display:none!important;}
 html.jt-v56-lesson-float body .spFloatPurchaseBtn .purchaseButton__btn--addToCart{
   width:100%!important; margin:0!important; min-height:44px!important;
   pointer-events:none!important; box-shadow:0 3px 12px rgba(25,20,14,.18)!important;
 }
 html.jt-v56-lesson-float body .spFloatPurchaseBtn .overwrapBtn{
   display:block!important; position:absolute!important; inset:0!important;
   width:100%!important;height:100%!important;margin:0!important;padding:0!important;
   z-index:5!important;pointer-events:auto!important;background:transparent!important;
 }
 html.jt-v56-lesson-float body .spFloatPurchaseBtn .overwrapBtn:focus-visible{outline:2px solid #ad8e45!important;outline-offset:3px;}
 @supports (-webkit-touch-callout:none) {
   @media(max-width:767px) and (hover:none) and (pointer:coarse) {
     html.jt-v56-lesson-float body .spFloatPurchaseBtn {
       bottom:calc(max(14px,env(safe-area-inset-bottom,0px)) + var(--jt-v56-vv-bottom,0px) + 48px)!important;
     }
   }
 }
 @media(min-width:768px){
   html.jt-v56-lesson-float body .spFloatPurchaseBtn{width:248px!important;left:calc(50% - 124px)!important;bottom:calc(20px + var(--jt-v56-vv-bottom,0px))!important;}
 }
 `;
 document.head.append(style);
 let pending=false,normal=null,root=null,ro=null;
 let visible=false, showSince=null, lastMotion=performance.now(), timer=0;
 const SHOW_DELAY=350, ENTER_MARGIN=96, EXIT_MARGIN=32;
 const intersect=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
 const rect=(l,t,r,b)=>({left:l,top:t,right:r,bottom:b});
 const controls='a[href],button,input,select,textarea,[role="button"],[role="link"],[role="checkbox"],[tabindex]:not([tabindex="-1"])';
 const show=on=>{
   visible=on;
   html.classList.toggle('jt-v56-float-show',on);
 };
 function hide(){
   showSince=null;
   if(timer){clearTimeout(timer);timer=0;}
   show(false);
 }
 function showWhenStable(){
   if(visible)return;
   const now=performance.now();
   if(showSince===null)showSince=now;
   const wait=Math.max(lastMotion+SHOW_DELAY,showSince+SHOW_DELAY)-now;
   if(wait<=0){if(timer){clearTimeout(timer);timer=0;}show(true);return;}
   if(timer)clearTimeout(timer);
   timer=setTimeout(()=>{timer=0;schedule();},Math.ceil(wait)+16);
 }
 function sync(){
   pending=false;
   const v=window.visualViewport,w=html.clientWidth,h=html.clientHeight;
   const view=rect(v?.offsetLeft||0,v?.offsetTop||0,(v?.offsetLeft||0)+(v?.width||w),(v?.offsetTop||0)+(v?.height||h));
   const gap=Math.max(0,h-view.bottom);
   html.style.setProperty('--jt-v56-vv-bottom',gap+'px');
   const region=document.querySelector('#spFloatPurchaseAncr');
   const n=region?.querySelector('.purchaseButton__btn--addToCart');
   const r=document.querySelector('.spFloatPurchaseBtn');
   if(n!==normal){if(ro&&normal)ro.unobserve(normal);normal=n;if(ro&&normal)ro.observe(normal);}
   root=r;
   if(!n||!r||!r.querySelector('.overwrapBtn[href="#spFloatPurchaseAncr"]')||n.disabled||n.hidden||n.getClientRects().length===0||window.scrollY<60||gap>110||(v&&v.scale>1.02)||document.activeElement?.matches('input,select,textarea,[contenteditable="true"]')||document.querySelector('dialog[open],[aria-modal="true"]'))return hide();
   const nStyle=getComputedStyle(n),nr=n.getBoundingClientRect();
   if(nStyle.visibility==='hidden'||nStyle.display==='none'||intersect(nr,view))return hide();
   // Only offer a return to purchasing AFTER the entire purchase guide and normal
   // checkout button have passed above the viewport; never while reading the guide.
   const regionBottom=Math.max(region.getBoundingClientRect().bottom,nr.bottom);
   if(regionBottom>view.top-(visible?EXIT_MARGIN:ENTER_MARGIN))return hide();
   const rootStyle=getComputedStyle(r);
   const left=view.left+(w>=768?(w-248)/2:(parseFloat(rootStyle.left)||14)),bottom=h-(parseFloat(rootStyle.bottom)||14);
   const width=Math.min(w>=768?248:244,w-28);
   const height=Math.max(56,nr.height);
   const projected=rect(left-4,bottom-height-4,left+width+4,bottom+4);
   // Hide if the compact control would cover any separately actionable content.
   for(const el of document.querySelectorAll(controls)){
     if(r.contains(el)||el===n||!el.getClientRects().length)continue;
     const q=el.getBoundingClientRect();if(q.width<=0||q.height<=0||!intersect(q,projected))continue;
     const cs=getComputedStyle(el);
     if(cs.visibility!=='hidden'&&cs.display!=='none'&&cs.pointerEvents!=='none'&&Number(cs.opacity)>0)return hide();
   }
   // The overlay is the same native anchor, not a second checkout button.
   const a=r.querySelector('.overwrapBtn');
   if(!a.getAttribute('aria-label'))a.setAttribute('aria-label','予約注文する / Reserve lesson — 購入欄へ移動');
   // Prevent a second independently focusable purchase button under the native overlay.
   const duplicate=r.querySelector('.purchaseButton__btn--addToCart');
   if(duplicate&&duplicate.tabIndex!==-1)duplicate.tabIndex=-1;
   showWhenStable();
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(sync);}}
 function motion(){lastMotion=performance.now();schedule();}
 if(typeof ResizeObserver==='function')ro=new ResizeObserver(schedule);
 addEventListener('scroll',motion,{passive:true,capture:true});
 addEventListener('resize',motion,{passive:true});
 addEventListener('load',schedule,{once:true});
 document.addEventListener('focusin',schedule);
 document.addEventListener('focusout',schedule);
 window.visualViewport?.addEventListener('resize',motion,{passive:true});
 window.visualViewport?.addEventListener('scroll',motion,{passive:true});
 function start(){if(document.body){new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});schedule();}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
