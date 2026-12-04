(function () {
  var input   = document.getElementById('searchInput');
  var buttons = document.querySelectorAll('#categoryFilter button');
  var items   = document.querySelectorAll('.event-item');
  var empty   = document.getElementById('emptyMsg');
  var count   = document.getElementById('resultCount');
  var activeCategory = 'all';

  function applyFilters() {
    var query = input.value.trim().toLowerCase();
    var shown = 0;

    items.forEach(function (item) {
      var name = item.dataset.name.toLowerCase();
      var cat  = item.dataset.category.toLowerCase();
      var matchName = name.indexOf(query) !== -1;
      var matchCat  = activeCategory === 'all' || cat === activeCategory;
      var visible = matchName && matchCat;

      item.classList.toggle('d-none', !visible);   // hide/show the card column
      if (visible) shown++;
    });

    empty.classList.toggle('d-none', shown !== 0);
    count.textContent = 'Showing ' + shown + ' of ' + items.length + ' events';
  }

  input.addEventListener('input', applyFilters);

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      applyFilters();
    });
  });

  applyFilters();
})();