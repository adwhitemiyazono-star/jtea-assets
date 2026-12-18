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

/* 16. Header Typography */

#mainHeader .headMessage a span {
  font-family: Vollkorn, "Noto Serif JP", "Hiragino Mincho ProN", serif !important;
  font-size: 14.6px !important;
  font-weight: 700 !important;
  letter-spacing: 0.8px !important;
  font-variant-numeric: lining-nums !important;
}

.headnav a:not(.searchicon a),
.headnav select,
.headnav select option,
.headnav .cart {
  font-family: Vollkorn, "Noto Serif JP", "Hiragino Mincho ProN", serif !important;
  font-weight: 700 !important;
  letter-spacing: 0.3px !important;
  font-variant-numeric: lining-nums !important;
}

.headnav li.info > a {
  font-size: 15px !important;
}

#baseMenu .cart a {
  font-family: Vollkorn, serif !important;
  font-weight: 700 !important;
  letter-spacing: 0.5px !important;
}

@media (min-width: 768px) {
  .headnav {
    white-space: nowrap !important;
  }

  .headnav li {
    flex-shrink: 0 !important;
  }
}
