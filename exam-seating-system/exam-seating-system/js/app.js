(() => {
  const pages = ['Dashboard', 'Students', 'Halls', 'Exams', 'Invigilators',
    'Seat Allocation', 'Reports', 'Student Search', 'Backup'];
  const $ = id => document.getElementById(id);
  let data;

  function show(page) {
    [...$('nav').children].forEach(b => b.dataset.page === page
      ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    if (page === 'Dashboard') renderDashboard($('view'), data);
    else $('view').innerHTML = `<h1>${Utils.esc(page)}</h1><p>This module is not built yet.</p>`;
  }

  $('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.elements;
    if (f.user.value !== 'admin' || f.pass.value !== 'admin123') {
      $('loginError').textContent = 'Wrong username or password.';
      return;
    }
    data = Store.load();
    $('warning').textContent = Store.error;
    $('login').hidden = true;
    $('app').hidden = false;
    $('nav').innerHTML = pages.map(p => `<button data-page="${p}">${p}</button>`).join('');
    show('Dashboard');
  });
  $('nav').addEventListener('click', e => {
    if (e.target.dataset.page) show(e.target.dataset.page);
  });
})();
