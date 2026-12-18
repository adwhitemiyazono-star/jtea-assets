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
    setTimeout(initializeJtea, 2000);
  });
} else {
  setTimeout(initializeJtea, 2000);
}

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
    setTimeout(styleNavColors, 2000);
  });
} else {
  setTimeout(styleNavColors, 2000);
}

/* 05. Salon Visual */

function styleSalonVisual() {
  const hero = document.querySelector('#homecatvisual .hero');
  if (!hero) return;

  const p = Array.from(hero.querySelectorAll('p')).find(
    p => p.textContent.includes('お茶を知る喜び')
  );

  if (p) {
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
    setTimeout(styleSalonVisual, 2000);
  });
} else {
  setTimeout(styleSalonVisual, 2000);
}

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

  setTimeout(styleCollections,2000);

})();
