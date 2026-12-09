/* Publications: list from publications-data.js, filtered by authorship tab, year and search. */
(function () {
  var DATA = window.PUBLICATIONS || [];
  var list = document.getElementById('pub-list');
  if (!list) return;

  var tabs = document.getElementById('pub-tabs');
  var yearsEl = document.getElementById('pub-years');
  var searchEl = document.getElementById('pub-search');
  var countEl = document.getElementById('pub-count');
  var state = { role: 'all', year: 'all', q: '' };

  function ko() { return document.documentElement.lang === 'ko'; }
  function isLead(p) { return /Eunji Ha<\/b><sup>[\^*]<\/sup>/.test(p.authors); }
  function plain(html) { return html.replace(/<[^>]+>/g, ''); }

  function matches(p, ignoreYear) {
    if (state.role === 'lead' && !isLead(p)) return false;
    if (!ignoreYear && state.year !== 'all' && p.year !== state.year) return false;
    if (state.q) {
      var hay = (p.title + ' ' + plain(p.authors) + ' ' + p.venue).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function renderYears() {
    var pool = DATA.filter(function (p) { return matches(p, true); });
    var counts = {};
    pool.forEach(function (p) { counts[p.year] = (counts[p.year] || 0) + 1; });
    var years = Object.keys(counts).sort().reverse();
    var rows = [['all', ko() ? '전체' : 'All', pool.length]].concat(years.map(function (y) { return [y, y, counts[y]]; }));
    yearsEl.innerHTML = rows.map(function (r) {
      return '<li><button type="button" data-y="' + r[0] + '" aria-pressed="' + (state.year === r[0]) + '">' +
        r[1] + '<span>' + r[2] + '</span></button></li>';
    }).join('');
  }

  function render() {
    renderYears();
    var items = DATA.filter(function (p) { return matches(p, false); });
    countEl.textContent = ko() ? items.length + '편 · 최신순' : items.length + ' papers · newest first';
    list.innerHTML = items.length ? items.map(function (p) {
      return '<li class="pub">' +
        '<h3><a href="' + p.url + '" target="_blank" rel="noopener">' + p.title + '</a></h3>' +
        '<div class="authors">' + p.authors + '</div>' +
        '<span class="venue"><i>' + p.venue + '</i> · ' + p.year + '</span>' +
      '</li>';
    }).join('') : '<li class="pub-empty">' + (window.siteT ? window.siteT('papers.none') : 'No papers match these filters.') + '</li>';
  }

  tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-role]');
    if (!b) return;
    state.role = b.dataset.role;
    state.year = 'all';
    tabs.querySelectorAll('[data-role]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    render();
  });
  yearsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-y]');
    if (!b) return;
    state.year = b.dataset.y;
    render();
  });
  searchEl.addEventListener('input', function () {
    state.q = searchEl.value.trim().toLowerCase();
    render();
  });
  document.addEventListener('site:languagechange', function () {
    searchEl.placeholder = ko() ? '제목, 저자, 저널' : 'Title, author, journal';
    render();
  });

  if (ko()) searchEl.placeholder = '제목, 저자, 저널';
  render();
})();
