/* Resources page: category cards filled from note-data.js (RESOURCES, STUDIES). */
(function () {
  function rows(arr) {
    return (arr || []).map(function (it) {
      var external = it.url && it.url.indexOf('http') === 0;
      var attr = external ? ' target="_blank" rel="noopener"' : '';
      return '<a class="res-row" href="' + it.url + '"' + attr + '>' +
        '<b>' + it.title + '</b>' +
        '<span>' + [it.tag, it.desc].filter(Boolean).join(' · ') + '</span>' +
      '</a>';
    }).join('');
  }
  function count(id, arr) {
    var el = document.getElementById(id);
    if (!el) return;
    var n = (arr || []).length;
    el.textContent = document.documentElement.lang === 'ko' ? n + '개' : n + ' items';
  }
  function render() {
    var resGrid = document.getElementById('resource-grid');
    if (resGrid) resGrid.innerHTML = rows(window.RESOURCES);
    var studyGrid = document.getElementById('study-grid');
    if (studyGrid) studyGrid.innerHTML = rows(window.STUDIES);
    count('resource-count', window.RESOURCES);
    count('study-count', window.STUDIES);
  }
  render();
  document.addEventListener('site:languagechange', render);
})();
