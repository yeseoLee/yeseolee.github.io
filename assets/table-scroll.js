// Wrap post tables so a table wider than the column scrolls inside its own box
// instead of widening the page.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.post-content table').forEach(function (table) {
    if (table.parentElement.classList.contains('table-scroll')) return;
    var wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
});
