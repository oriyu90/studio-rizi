// モバイル用サイドバーの開閉のみ
(function () {
  var btn = document.querySelector('.menu-btn');
  var scrim = document.querySelector('.scrim');
  if (!btn) return;
  function setOpen(open) {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  function close() { setOpen(false); }
  btn.addEventListener('click', function () {
    setOpen(!document.body.classList.contains('nav-open'));
  });
  if (scrim) scrim.addEventListener('click', close);
  document.querySelectorAll('.sidebar a').forEach(function (a) {
    a.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
