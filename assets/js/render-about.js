/* About 페이지 "관련 논문" — 각 연구 분야(article)의 data-pubs="제목 일부|제목 일부" 로
 * publications-data.js 에서 논문을 찾아, 분야 필터가 있는 목록 하나로 보여줍니다. */
(function () {
  var pubs = window.PUBLICATIONS || [];
  var list = document.getElementById('rel-list');
  var filter = document.getElementById('rel-filter');
  var countEl = document.getElementById('rel-count');
  if (!list || !filter) return;

  var areas = [];
  var items = [];
  document.querySelectorAll('article[data-pubs]').forEach(function (art) {
    var key = art.querySelector('h3 [data-page-text]').dataset.pageText;
    var num = art.querySelector('.rd-num').textContent;
    areas.push({ id: art.id, key: key, num: num });
    art.dataset.pubs.split('|').forEach(function (q) {
      q = q.trim().toLowerCase();
      var p = pubs.find(function (x) { return x.title.toLowerCase().indexOf(q) !== -1; });
      if (p) items.push({ area: art.id, num: num, key: key, p: p });
    });
  });

  var active = 'all';
  function ko() { return document.documentElement.lang === 'ko'; }

  filter.innerHTML = '<button class="chip" type="button" data-area="all" aria-pressed="true"></button>' +
    areas.map(function (a) {
      return '<button class="chip" type="button" data-area="' + a.id + '" aria-pressed="false">' +
        a.num + ' <span data-page-text="' + a.key + '"></span></button>';
    }).join('');

  function render() {
    filter.querySelector('[data-area="all"]').textContent = ko() ? '전체' : 'All';
    filter.querySelectorAll('[data-area]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.area === active)); });
    var shown = items.filter(function (it) { return active === 'all' || it.area === active; });
    countEl.textContent = ko() ? shown.length + '편' : shown.length + ' papers';
    list.innerHTML = shown.map(function (it) {
      return '<li><div><a href="' + it.p.url + '" target="_blank" rel="noopener"></a><span class="v"></span></div>' +
        '<span class="area">' + it.num + ' <span data-page-text="' + it.key + '"></span></span></li>';
    }).join('');
    Array.prototype.forEach.call(list.children, function (li, i) {
      li.querySelector('a').textContent = shown[i].p.title;
      li.querySelector('.v').textContent = shown[i].p.venue + ' · ' + shown[i].p.year;
    });
    if (window.translatePage) window.translatePage(list);
  }

  filter.addEventListener('click', function (e) {
    var b = e.target.closest('[data-area]');
    if (!b) return;
    active = b.dataset.area;
    render();
  });
  document.addEventListener('site:languagechange', render);
  render();
})();
