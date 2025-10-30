// index.js
(function () {
  const pwd = document.getElementById('password');
  const len = document.getElementById('len');
  const special = document.getElementById('special');
  const upper = document.getElementById('upper');
  const number = document.getElementById('number');
  const submitBtn = document.getElementById('submitBtn');
  const form = document.getElementById('pwForm');
  const toast = document.getElementById('toast');
  const toggleBtn = document.getElementById('toggleBtn');

  // regex rules
  const rules = {
    length: p => p.length >= 8,
    special: p => /[^A-Za-z0-9]/.test(p),
    upper: p => /[A-Z]/.test(p),
    number: p => /\d/.test(p)
  };

  // utility: update individual item element
  function updateItem(el, ok) {
    if (ok) {
      el.classList.add('valid');
      el.querySelector('.dot').textContent = '✓';
      el.querySelector('.text').style.color = '';
    } else {
      el.classList.remove('valid');
      el.querySelector('.dot').textContent = '●';
      el.querySelector('.text').style.color = '';
    }
  }

  // check all rules and toggle submit button
  function validateAll(value) {
    const okLen = rules.length(value);
    const okSpecial = rules.special(value);
    const okUpper = rules.upper(value);
    const okNumber = rules.number(value);

    updateItem(len, okLen);
    updateItem(special, okSpecial);
    updateItem(upper, okUpper);
    updateItem(number, okNumber);

    const all = okLen && okSpecial && okUpper && okNumber;
    submitBtn.disabled = !all;
    return all;
  }

  // live validate on input
  pwd.addEventListener('input', (e) => {
    validateAll(e.target.value);
  });

  // toggle show/hide password
  toggleBtn.addEventListener('click', () => {
    pwd.type = pwd.type === 'password' ? 'text' : 'password';
    toggleBtn.textContent = pwd.type === 'password' ? '👁️' : '🙈';
  });

  // submit handler: show toast success
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = pwd.value || '';
    if (!validateAll(value)) return;
    // show success toast
    toast.hidden = false;
    toast.classList.add('show');
    // clear password for safety (optional)
    pwd.value = '';
    validateAll('');

    // hide after 2.2s
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => (toast.hidden = true), 250);
    }, 2200);
  });

  // initial run (empty)
  validateAll('');
})();
