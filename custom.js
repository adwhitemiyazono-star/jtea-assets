function styleViewMore() {
  const a = document.querySelector('#moreItems a');
  if (a && !a.querySelector('span')) {
    a.innerHTML = 'VIEW MORE<span>もっと見る</span>';
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', styleViewMore);
} else {
  styleViewMore();
}
