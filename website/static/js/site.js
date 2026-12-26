// モバイル用サイドバーの開閉と言語選択の保存
(function () {
  // 言語切替: 選択を保存し、次回以降の自動誘導より優先する
  document.querySelectorAll('a[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('studio-rizi-lang', a.getAttribute('data-lang')); } catch (e) {}
    });
  });

  var btn = document.querySelector('.menu-btn');
  var scrim = document.querySelector('.scrim');
  if (!btn) return;
  var labels = {
    ja: ['メニューを開く', 'メニューを閉じる'],
    en: ['Open menu', 'Close menu'],
    zh: ['打开菜单', '关闭菜单'],
    pt: ['Abrir menu', 'Fechar menu'],
    es: ['Abrir menú', 'Cerrar menú'],
    ar: ['فتح القائمة', 'إغلاق القائمة'],
    fr: ['Ouvrir le menu', 'Fermer le menu'],
    de: ['Menü öffnen', 'Menü schließen'],
    ru: ['Открыть меню', 'Закрыть меню'],
    ko: ['메뉴 열기', '메뉴 닫기']
  };
  var lang = (document.documentElement.getAttribute('lang') || 'ja').split('-')[0];
  var label = labels[lang] || labels.en;
  function setOpen(open) {
    document.body.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? label[1] : label[0]);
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
