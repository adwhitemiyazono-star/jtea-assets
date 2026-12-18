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
