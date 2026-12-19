document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.createdAt = new Date().toISOString();
    let messages = [];
    try { messages = JSON.parse(localStorage.getItem('sneakerzone-messages') || '[]'); } catch (_) {}
    messages.push(data);
    localStorage.setItem('sneakerzone-messages', JSON.stringify(messages));
    form.reset();
    let status = form.querySelector('[role=status]');
    if (!status) { status = document.createElement('p'); status.setAttribute('role', 'status'); status.className = 'form-status'; form.appendChild(status); }
    status.innerHTML = 'C&#7843;m &#417;n b&#7841;n! Tin nh&#7855;n &#273;&#227; &#273;&#432;&#7907;c l&#432;u tr&#234;n thi&#7871;t b&#7883; n&#224;y. &#272;&#226;y l&#224; b&#7843;n th&#7917; nghi&#7879;m; c&#7917;a h&#224;ng ch&#432;a nh&#7853;n &#273;&#432;&#7907;c tin nh&#7855;n.';
  });
});
