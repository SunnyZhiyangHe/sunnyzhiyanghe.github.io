/* Entry index (see _includes/sidebar.html): highlight the entry for the
   section currently being read. */
(function () {
  var links = document.querySelectorAll('.entry-index a');
  var targets = [];
  links.forEach(function (a) {
    var el = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (el) targets.push({ link: a, el: el });
  });
  if (!targets.length) return;
  var current = null;
  function update() {
    var offset = 120; // just below the fixed masthead
    var active = targets[0];
    for (var i = 0; i < targets.length; i++) {
      if (targets[i].el.getBoundingClientRect().top - offset <= 0) active = targets[i];
    }
    // At the very bottom, the last section is the one being read.
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) active = targets[targets.length - 1];
    if (active === current) return;
    if (current) current.link.classList.remove('is-active');
    active.link.classList.add('is-active');
    current = active;
    // Keep the active entry visible if the list itself scrolls.
    var list = active.link.closest('ul');
    var li = active.link.parentNode;
    if (li.offsetTop < list.scrollTop || li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = li.offsetTop - list.clientHeight / 2;
    }
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
  }, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update); // images shift headings once loaded
  update();
})();
